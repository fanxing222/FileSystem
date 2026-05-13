package com.filesystem.dto;

import java.io.File;

public class FileInfo {
    private String name;
    private String absolutePath;
    private boolean isDirectory;
    private boolean isFile;
    private long size;
    private long lastModified;
    private boolean hidden;

    public FileInfo() {}

    public static FileInfo from(File f) {
        FileInfo info = new FileInfo();
        info.name = f.getName();
        info.absolutePath = f.getAbsolutePath();
        info.isDirectory = f.isDirectory();
        info.isFile = f.isFile();
        info.size = f.isFile() ? f.length() : 0;
        info.lastModified = f.lastModified();
        info.hidden = f.isHidden();
        return info;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getAbsolutePath() { return absolutePath; }
    public void setAbsolutePath(String absolutePath) { this.absolutePath = absolutePath; }

    public boolean isDirectory() { return isDirectory; }
    public void setDirectory(boolean directory) { isDirectory = directory; }

    public boolean isFile() { return isFile; }
    public void setFile(boolean file) { isFile = file; }

    public long getSize() { return size; }
    public void setSize(long size) { this.size = size; }

    public long getLastModified() { return lastModified; }
    public void setLastModified(long lastModified) { this.lastModified = lastModified; }

    public boolean isHidden() { return hidden; }
    public void setHidden(boolean hidden) { this.hidden = hidden; }
}
