// services/storageService.js
import fs from "fs";
import path from "path";

class StorageService {
  constructor() {
    this.uploadDir = path.join(process.cwd(), "uploads");
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  saveFile(file) {
    try {
      const filePath = path.join(this.uploadDir, file.name);
      fs.writeFileSync(filePath, file.data);
      return `/uploads/${file.name}`;
    } catch (err) {
      console.error("File Upload Error:", err.message);
      throw new Error("Failed to store file");
    }
  }

  deleteFile(filename) {
    try {
      const filePath = path.join(this.uploadDir, filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    } catch (err) {
      console.error("Delete File Error:", err.message);
    }
  }
}

export default new StorageService();
