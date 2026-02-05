import path from 'path';
import fs from 'fs/promises';

export const uploadImage = async (file) => {
  try {
    const uploadDir = 'uploads';
    await fs.mkdir(uploadDir, { recursive: true });
    
    const fileName = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadDir, fileName);
    
    await fs.writeFile(filePath, file.buffer);
    return fileName;
  } catch (error) {
    throw new Error('Error uploading file: ' + error.message);
  }
};