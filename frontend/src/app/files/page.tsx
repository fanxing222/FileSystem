"use client";

import { useState, useEffect, useCallback } from "react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Search,
  Trash2,
  FileText,
  Image,
  Video,
  Music,
  File,
  Folder,
  FolderPlus,
  Loader2,
  AlertCircle,
  RefreshCw,
  ChevronRight,
  HardDrive,
} from "lucide-react";
import { listFiles, deleteFile, createFolder } from "@/lib/api";
import { FileInfo } from "@/types/file";

// 获取文件类型
function getFileType(file: FileInfo): string {
  if (file.isDirectory) return "Folder";
  const ext = file.name.split(".").pop()?.toLowerCase() || "";
  if (["pdf"].includes(ext)) return "PDF";
  if (["doc", "docx"].includes(ext)) return "Word";
  if (["xls", "xlsx"].includes(ext)) return "Excel";
  if (["jpg", "jpeg", "png", "gif", "bmp", "svg", "webp"].includes(ext))
    return "Image";
  if (["mp4", "avi", "mov", "mkv", "flv"].includes(ext)) return "Video";
  if (["mp3", "wav", "flac", "aac", "ogg"].includes(ext)) return "Audio";
  if (["zip", "rar", "7z", "tar", "gz"].includes(ext)) return "Archive";
  return "File";
}

// 获取类型图标
function getTypeIcon(type: string) {
  switch (type) {
    case "PDF":
    case "Word":
    case "Excel":
      return FileText;
    case "Image":
      return Image;
    case "Video":
      return Video;
    case "Audio":
      return Music;
    case "Folder":
      return Folder;
    default:
      return File;
  }
}

// 获取类型颜色
function getTypeColor(type: string) {
  switch (type) {
    case "PDF":
      return "bg-red-500";
    case "Word":
      return "bg-blue-500";
    case "Excel":
      return "bg-green-600";
    case "Image":
      return "bg-green-500";
    case "Video":
      return "bg-purple-500";
    case "Audio":
      return "bg-orange-500";
    case "Folder":
      return "bg-yellow-500";
    default:
      return "bg-gray-500";
  }
}

// 格式化文件大小
function formatSize(bytes: number): string {
  if (bytes === 0) return "—";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

// 格式化日期
function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60));
      return minutes <= 1 ? "刚刚" : `${minutes} 分钟前`;
    }
    return `${hours} 小时前`;
  }
  if (days === 1) return "昨天";
  if (days < 7) return `${days} 天前`;

  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export default function FilesPage() {
  const [files, setFiles] = useState<FileInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPath, setCurrentPath] = useState("/tmp");
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [fileToDelete, setFileToDelete] = useState<FileInfo | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [createFolderOpen, setCreateFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [creating, setCreating] = useState(false);

  // 加载文件列表
  const fetchFiles = useCallback(async (path: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await listFiles(path);
      setFiles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "加载文件列表失败");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFiles(currentPath);
  }, [currentPath, fetchFiles]);

  // 进入文件夹
  const navigateToFolder = (folder: FileInfo) => {
    if (folder.isDirectory) {
      setCurrentPath(folder.absolutePath);
    }
  };

  // 导航到父目录
  const navigateToParent = () => {
    const parentPath = currentPath.substring(0, currentPath.lastIndexOf("/"));
    if (parentPath && parentPath.length >= 1) {
      setCurrentPath(parentPath || "/");
    }
  };

  // 导航面包屑
  const navigateTo = (path: string) => {
    setCurrentPath(path);
  };

  // 确认删除
  const confirmDelete = (file: FileInfo) => {
    setFileToDelete(file);
    setDeleteDialogOpen(true);
  };

  // 执行删除
  const handleDelete = async () => {
    if (!fileToDelete) return;
    setDeleting(true);
    try {
      await deleteFile(fileToDelete.absolutePath);
      setFiles(files.filter((f) => f.absolutePath !== fileToDelete.absolutePath));
      setDeleteDialogOpen(false);
      setFileToDelete(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "删除失败");
    } finally {
      setDeleting(false);
    }
  };

  // 创建文件夹
  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return;
    setCreating(true);
    try {
      const newFolder = await createFolder(currentPath, newFolderName.trim());
      setFiles([...files, newFolder]);
      setCreateFolderOpen(false);
      setNewFolderName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "创建文件夹失败");
    } finally {
      setCreating(false);
    }
  };

  // 搜索过滤
  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 路径面包屑
  const pathParts = currentPath.split("/").filter(Boolean);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">文件管理</h1>
          <p className="text-muted-foreground">管理您的所有文件和文件夹</p>
        </div>
        <Button onClick={() => setCreateFolderOpen(true)}>
          <FolderPlus className="mr-2 h-4 w-4" />
          新建文件夹
        </Button>
      </div>

      {/* 面包屑导航 */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <button
          onClick={() => navigateTo("/")}
          className="hover:text-foreground transition-colors"
        >
          <HardDrive className="h-4 w-4" />
        </button>
        {pathParts.map((part, index) => {
          const path = "/" + pathParts.slice(0, index + 1).join("/");
          const isLast = index === pathParts.length - 1;
          return (
            <div key={path} className="flex items-center gap-1">
              <ChevronRight className="h-4 w-4" />
              <button
                onClick={() => navigateTo(path)}
                className={`hover:text-foreground transition-colors ${
                  isLast ? "text-foreground font-medium" : ""
                }`}
              >
                {part}
              </button>
            </div>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>所有文件</CardTitle>
              <CardDescription>
                {loading ? "加载中..." : `共 ${filteredFiles.length} 个文件`}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="搜索文件..."
                  className="pl-10 w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => fetchFiles(currentPath)}
                disabled={loading}
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* 错误提示 */}
          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-destructive">
              <AlertCircle className="h-4 w-4" />
              <p className="text-sm">{error}</p>
              <Button
                variant="ghost"
                size="sm"
                className="ml-auto"
                onClick={() => setError(null)}
              >
                关闭
              </Button>
            </div>
          )}

          {/* 加载状态 */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <span className="ml-2 text-muted-foreground">加载中...</span>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>文件名</TableHead>
                  <TableHead>类型</TableHead>
                  <TableHead>大小</TableHead>
                  <TableHead>修改日期</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* 返回上级目录 */}
                {currentPath !== "/" && (
                  <TableRow
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={navigateToParent}
                  >
                    <TableCell>
                      <div className="rounded-md p-2 bg-muted">
                        <Folder className="h-4 w-4" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">..</TableCell>
                    <TableCell>
                      <Badge variant="secondary">文件夹</Badge>
                    </TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                )}

                {filteredFiles.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      <p className="text-muted-foreground">
                        {searchQuery ? "没有匹配的文件" : "此目录为空"}
                      </p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredFiles.map((file) => {
                    const fileType = getFileType(file);
                    const TypeIcon = getTypeIcon(fileType);
                    return (
                      <TableRow
                        key={file.absolutePath}
                        className={
                          file.isDirectory
                            ? "cursor-pointer hover:bg-muted/50"
                            : ""
                        }
                        onClick={
                          file.isDirectory
                            ? () => navigateToFolder(file)
                            : undefined
                        }
                      >
                        <TableCell>
                          <div
                            className={`rounded-md p-2 ${getTypeColor(
                              fileType
                            )}`}
                          >
                            <TypeIcon className="h-4 w-4 text-white" />
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">
                          {file.name}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {file.isDirectory ? "文件夹" : fileType}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {file.isDirectory ? "—" : formatSize(file.size)}
                        </TableCell>
                        <TableCell>
                          {formatDate(file.lastModified)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              confirmDelete(file);
                            }}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* 删除确认对话框 */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认删除</DialogTitle>
            <DialogDescription>
              您确定要删除 &quot;{fileToDelete?.name}&quot; 吗？此操作无法撤销。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              disabled={deleting}
            >
              取消
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              删除
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 创建文件夹对话框 */}
      <Dialog open={createFolderOpen} onOpenChange={setCreateFolderOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新建文件夹</DialogTitle>
            <DialogDescription>
              在当前目录下创建新文件夹
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              placeholder="请输入文件夹名称"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreateFolder();
              }}
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setCreateFolderOpen(false);
                setNewFolderName("");
              }}
              disabled={creating}
            >
              取消
            </Button>
            <Button
              onClick={handleCreateFolder}
              disabled={creating || !newFolderName.trim()}
            >
              {creating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              创建
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
