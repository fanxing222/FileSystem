// 文件信息类型 - 对应后端 FileInfo.java
export interface FileInfo {
  name: string;
  absolutePath: string;
  isDirectory: boolean;
  isFile: boolean;
  size: number;
  lastModified: number;
  hidden: boolean;
}

// API 响应类型 - 对应后端 ApiResponse.java
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

// 创建文件夹请求
export interface CreateFolderRequest {
  parentDir: string;
  folderName: string;
}

// 上传进度
export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}
