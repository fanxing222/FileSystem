package com.filesystem.controller;

import com.filesystem.dto.ApiResponse;
import com.filesystem.dto.CreateFolderRequest;
import com.filesystem.dto.FileInfo;
import com.filesystem.service.FileService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.annotation.PostConstruct;
import java.io.File;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api")
public class FileController {

    private static final Logger log = LoggerFactory.getLogger(FileController.class);

    private final FileService fileService;

    @Value("${app.default-directory:/tmp}")
    private String defaultDirectory;

    public FileController(FileService fileService) {
        this.fileService = fileService;
    }

    @PostConstruct
    public void init() {
        File dir = new File(defaultDirectory);
        if (!dir.exists()) {
            boolean created = dir.mkdirs();
            log.info("默认目录 {} 不存在，已自动创建: {}", defaultDirectory, created);
        } else {
            log.info("默认目录: {}", defaultDirectory);
        }
    }

    /**
     * 获取目录下的文件列表
     * GET /api/files?path=/tmp
     */
    @GetMapping("/files")
    public ApiResponse<List<FileInfo>> listFiles(@RequestParam(required = false) String path) {
        if (path == null || path.isBlank()) {
            path = defaultDirectory;
        }
        // 确保默认目录存在 / Ensure default directory exists
        File dir = new File(path);
        if (!dir.exists() && path.equals(defaultDirectory)) {
            dir.mkdirs();
        }
        List<FileInfo> files = fileService.listFiles(path);
        return ApiResponse.success(files);
    }

    /**
     * 创建文件夹
     * POST /api/folders
     */
    @PostMapping("/folders")
    public ApiResponse<FileInfo> createFolder(@RequestBody CreateFolderRequest request) {
        FileInfo folder = fileService.createDirectory(request.getParentDir(), request.getFolderName());
        return ApiResponse.success("文件夹创建成功", folder);
    }

    /**
     * 创建文件
     * POST /api/files/file?parentDir=D:\&fileName=test.txt
     */
    @PostMapping("/files/file")
    public ApiResponse<FileInfo> createFile(@RequestParam String parentDir, @RequestParam String fileName) {
        FileInfo file = fileService.createFile(parentDir, fileName);
        return ApiResponse.success("文件创建成功", file);
    }

    /**
     * 删除文件或文件夹
     * DELETE /api/files?path=D:\test.txt
     */
    @DeleteMapping("/files")
    public ApiResponse<Void> deleteFile(@RequestParam String path) {
        fileService.deleteFile(path);
        return ApiResponse.success("删除成功", null);
    }

    /**
     * 上传文件
     * POST /api/upload (multipart/form-data)
     */
    @PostMapping("/upload")
    public ApiResponse<FileInfo> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam("directory") String directory) throws IOException {
        File dir = new File(directory);
        if (!dir.exists() || !dir.isDirectory()) {
            return ApiResponse.error(400, "目标目录不存在: " + directory);
        }
        File target = new File(dir, file.getOriginalFilename());
        file.transferTo(target);
        return ApiResponse.success("上传成功", FileInfo.from(target));
    }
}
