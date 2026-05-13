package com.filesystem.service;

import com.filesystem.dto.FileInfo;
import com.filesystem.exception.BusinessException;
import org.springframework.stereotype.Service;

import java.awt.*;
import java.io.File;
import java.io.IOException;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FileService {

    /**
     * 获取目录下的文件列表（过滤隐藏文件）
     * List files in directory, filtering hidden files
     */
    public List<FileInfo> listFiles(String directoryPath) {
        File dir = new File(directoryPath);
        if (!dir.exists()) {
            throw new BusinessException(404, "路径不存在: " + directoryPath);
        }
        if (!dir.isDirectory()) {
            throw new BusinessException(400, "路径不是目录: " + directoryPath);
        }
        File[] files = dir.listFiles();
        if (files == null) {
            return List.of();
        }
        return Arrays.stream(files)
                .filter(f -> !f.isHidden())
                .map(FileInfo::from)
                .collect(Collectors.toList());
    }

    /**
     * 创建文件
     * Create a new file
     */
    public FileInfo createFile(String parentDir, String fileName) {
        File parent = new File(parentDir);
        if (!parent.exists() || !parent.isDirectory()) {
            throw new BusinessException(400, "父目录不存在: " + parentDir);
        }
        File file = new File(parent, fileName);
        if (file.exists()) {
            throw new BusinessException(400, "文件已存在: " + fileName);
        }
        try {
            if (!file.createNewFile()) {
                throw new BusinessException(500, "文件创建失败: " + fileName);
            }
        } catch (IOException e) {
            throw new BusinessException(500, "文件创建失败: " + e.getMessage());
        }
        return FileInfo.from(file);
    }

    /**
     * 创建文件夹
     * Create a new directory
     */
    public FileInfo createDirectory(String parentDir, String dirName) {
        File parent = new File(parentDir);
        if (!parent.exists() || !parent.isDirectory()) {
            throw new BusinessException(400, "父目录不存在: " + parentDir);
        }
        File dir = new File(parent, dirName);
        if (dir.exists()) {
            throw new BusinessException(400, "文件夹已存在: " + dirName);
        }
        if (!dir.mkdir()) {
            throw new BusinessException(500, "文件夹创建失败: " + dirName);
        }
        return FileInfo.from(dir);
    }

    /**
     * 删除文件或文件夹
     * Delete a file or directory
     */
    public void deleteFile(String path) {
        File file = new File(path);
        if (!file.exists()) {
            throw new BusinessException(404, "文件不存在: " + path);
        }
        if (!file.delete()) {
            throw new BusinessException(500, "删除失败: " + path);
        }
    }

    /**
     * 用系统默认程序打开文件（仅 Swing 模式使用）
     * Open file with system default program (Swing-only)
     */
    public void openFile(String path) {
        File file = new File(path);
        if (!file.exists()) {
            throw new BusinessException(404, "文件不存在: " + path);
        }
        try {
            Desktop.getDesktop().open(file);
        } catch (IOException e) {
            throw new BusinessException(500, "无法打开文件: " + e.getMessage());
        }
    }
}
