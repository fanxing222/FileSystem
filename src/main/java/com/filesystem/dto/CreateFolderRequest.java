package com.filesystem.dto;

public class CreateFolderRequest {
    private String parentDir;
    private String folderName;

    public CreateFolderRequest() {}

    public String getParentDir() { return parentDir; }
    public void setParentDir(String parentDir) { this.parentDir = parentDir; }

    public String getFolderName() { return folderName; }
    public void setFolderName(String folderName) { this.folderName = folderName; }
}
