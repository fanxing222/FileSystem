import { ApiResponse, FileInfo, CreateFolderRequest, UploadProgress } from "@/types/file";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

// 通用 fetch 封装
async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ApiResponse<T> = await response.json();

  if (data.code !== 200) {
    throw new Error(data.message || "请求失败");
  }

  return data;
}

// 获取文件列表
export async function listFiles(path: string): Promise<FileInfo[]> {
  const encodedPath = encodeURIComponent(path);
  const response = await request<FileInfo[]>(`/api/files?path=${encodedPath}`);
  return response.data;
}

// 创建文件夹
export async function createFolder(
  parentDir: string,
  folderName: string
): Promise<FileInfo> {
  const response = await request<FileInfo>("/api/folders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ parentDir, folderName } as CreateFolderRequest),
  });
  return response.data;
}

// 删除文件或文件夹
export async function deleteFile(path: string): Promise<void> {
  const encodedPath = encodeURIComponent(path);
  await request<void>(`/api/files?path=${encodedPath}`, {
    method: "DELETE",
  });
}

// 上传文件（带进度回调）
export function uploadFile(
  file: File,
  directory: string,
  onProgress?: (progress: UploadProgress) => void
): Promise<FileInfo> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress({
          loaded: event.loaded,
          total: event.total,
          percentage: Math.round((event.loaded / event.total) * 100),
        });
      }
    });

    xhr.addEventListener("load", () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const response: ApiResponse<FileInfo> = JSON.parse(xhr.responseText);
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(new Error(response.message || "上传失败"));
        }
      } else {
        reject(new Error(`上传失败: ${xhr.status}`));
      }
    });

    xhr.addEventListener("error", () => {
      reject(new Error("网络错误"));
    });

    const formData = new FormData();
    formData.append("file", file);
    formData.append("directory", directory);

    xhr.open("POST", `${API_BASE_URL}/api/upload`);
    xhr.send(formData);
  });
}
