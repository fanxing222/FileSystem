"use client";

import { useState, useCallback, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Upload,
  X,
  FileText,
  CheckCircle,
  AlertCircle,
  CloudUpload,
  Loader2,
  FolderOpen,
} from "lucide-react";
import { uploadFile } from "@/lib/api";
import { UploadProgress } from "@/types/file";

interface UploadFileItem {
  id: string;
  file: File;
  progress: number;
  status: "pending" | "uploading" | "complete" | "error";
  error?: string;
}

export default function UploadPage() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [directory, setDirectory] = useState("/tmp");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      addFiles(selectedFiles);
    }
  }, []);

  const addFiles = (newFiles: File[]) => {
    const uploadItems: UploadFileItem[] = newFiles.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      file,
      progress: 0,
      status: "pending",
    }));
    setFiles((prev) => [...prev, ...uploadItems]);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const uploadSingleFile = async (item: UploadFileItem) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === item.id ? { ...f, status: "uploading", progress: 0 } : f
      )
    );

    try {
      await uploadFile(item.file, directory, (progress: UploadProgress) => {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === item.id ? { ...f, progress: progress.percentage } : f
          )
        );
      });

      setFiles((prev) =>
        prev.map((f) =>
          f.id === item.id ? { ...f, status: "complete", progress: 100 } : f
        )
      );
    } catch (err) {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === item.id
            ? {
                ...f,
                status: "error",
                error: err instanceof Error ? err.message : "上传失败",
              }
            : f
        )
      );
    }
  };

  const uploadAll = async () => {
    const pendingFiles = files.filter((f) => f.status === "pending");
    for (const file of pendingFiles) {
      await uploadSingleFile(file);
    }
  };

  const clearCompleted = () => {
    setFiles((prev) => prev.filter((f) => f.status !== "complete"));
  };

  const pendingCount = files.filter((f) => f.status === "pending").length;
  const uploadingCount = files.filter((f) => f.status === "uploading").length;
  const completedCount = files.filter((f) => f.status === "complete").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">上传文件</h1>
        <p className="text-muted-foreground">拖拽文件到此处或点击选择文件</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>选择文件</CardTitle>
          <CardDescription>支持所有常见文件格式，单个文件最大 500MB</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* 目标目录 */}
          <div className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">上传到：</span>
            <Input
              value={directory}
              onChange={(e) => setDirectory(e.target.value)}
              placeholder="目标目录路径"
              className="flex-1"
            />
          </div>

          {/* 拖拽区域 */}
          <div
            className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 transition-colors ${
              isDragging
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25 hover:border-primary/50"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <CloudUpload className="h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-lg font-medium">拖拽文件到此处上传</p>
            <p className="mt-1 text-sm text-muted-foreground">
              或者点击此处选择文件
            </p>
            <Button className="mt-4" type="button">
              <Upload className="mr-2 h-4 w-4" />
              选择文件
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileSelect}
            />
          </div>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>上传队列</CardTitle>
                <CardDescription>
                  {pendingCount} 个待上传，{uploadingCount} 个上传中，{completedCount} 个已完成
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                {completedCount > 0 && (
                  <Button variant="outline" size="sm" onClick={clearCompleted}>
                    清除已完成
                  </Button>
                )}
                <Button
                  size="sm"
                  onClick={uploadAll}
                  disabled={pendingCount === 0 || uploadingCount > 0}
                >
                  {uploadingCount > 0 ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      上传中...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      全部上传 ({pendingCount})
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {files.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-lg border p-4"
                >
                  <div className="rounded-md bg-primary/10 p-2">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatSize(item.file.size)}
                    </p>
                    {(item.status === "uploading" || item.status === "complete") && (
                      <div className="mt-2 h-2 w-full rounded-full bg-secondary">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            item.status === "complete"
                              ? "bg-green-500"
                              : "bg-primary"
                          }`}
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    )}
                    {item.status === "error" && item.error && (
                      <p className="mt-1 text-sm text-destructive">{item.error}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {item.status === "pending" && (
                      <Badge variant="secondary">待上传</Badge>
                    )}
                    {item.status === "uploading" && (
                      <Badge variant="secondary">{item.progress}%</Badge>
                    )}
                    {item.status === "complete" && (
                      <Badge variant="default" className="bg-green-500">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        完成
                      </Badge>
                    )}
                    {item.status === "error" && (
                      <Badge variant="destructive">
                        <AlertCircle className="mr-1 h-3 w-3" />
                        失败
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFile(item.id)}
                      disabled={item.status === "uploading"}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
