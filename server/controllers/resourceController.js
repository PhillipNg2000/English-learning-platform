const Resource = require("../models/Resource");
const fs = require("fs");
const path = require("path");

const getResources = async (req, res) => {
    try {
        const query = {};
        if (req.query.category) {
            query.category = req.query.category;
        }
        const resources = await Resource.find(query).sort({ createdAt: -1 });
        res.json({ success: true, resources });
    } catch (err) {
        res.status(500).json({ success: false, message: "Lỗi máy chủ" });
    }
};

const createResource = async (req, res) => {
    try {
        const { title, description, category } = req.body;
        
        if (!title || !description || !category) {
            return res.status(400).json({ success: false, message: "Vui lòng điền đủ thông tin" });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ success: false, message: "Vui lòng đính kèm ít nhất một file tài liệu" });
        }

        const fileNames = req.files.map(f => f.filename);

        const newResource = new Resource({
            title,
            description,
            category,
            files: fileNames,
        });

        await newResource.save();
        res.status(201).json({ success: true, message: "Thêm tài liệu thành công", resource: newResource });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Lỗi tạo tài liệu" });
    }
};

const updateResource = async (req, res) => {
    try {
        const { title, description, category } = req.body;
        const resourceId = req.params.id;

        const updateData = { title, description, category };

        if (req.files && req.files.length > 0) {
            updateData.files = req.files.map(f => f.filename);
            
            // Delete old files from disk
            const resource = await Resource.findById(resourceId);
            if (resource) {
                if (resource.fileUrl) {
                    const filePath = path.join(__dirname, "..", "uploads", resource.fileUrl);
                    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
                }
                if (resource.files && resource.files.length > 0) {
                    resource.files.forEach(filename => {
                        const filePath = path.join(__dirname, "..", "uploads", filename);
                        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
                    });
                }
            }
        }

        const updatedResource = await Resource.findByIdAndUpdate(
            resourceId,
            updateData,
            { new: true }
        );

        if (!updatedResource) {
            return res.status(404).json({ success: false, message: "Không tìm thấy tài liệu" });
        }

        res.json({ success: true, message: "Cập nhật thành công", resource: updatedResource });
    } catch (err) {
        res.status(500).json({ success: false, message: "Lỗi cập nhật tài liệu" });
    }
};

const deleteResource = async (req, res) => {
    try {
        const resourceId = req.params.id;
        const resource = await Resource.findById(resourceId);
        
        if (!resource) {
            return res.status(404).json({ success: false, message: "Không tìm thấy tài liệu" });
        }

        // Xóa file cũ đơn lẻ (backward compatibility)
        if (resource.fileUrl) {
            const filePath = path.join(__dirname, "..", "uploads", resource.fileUrl);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        // Xóa các files trong mảng mới
        if (resource.files && resource.files.length > 0) {
            resource.files.forEach(filename => {
                const filePath = path.join(__dirname, "..", "uploads", filename);
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            });
        }

        await Resource.findByIdAndDelete(resourceId);
        res.json({ success: true, message: "Xóa tài liệu thành công" });
    } catch (err) {
        res.status(500).json({ success: false, message: "Lỗi xóa tài liệu" });
    }
};

module.exports = {
    getResources,
    createResource,
    updateResource,
    deleteResource,
};
