import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  HardDrive,
  FileText,
  Upload,
  TrendingUp,
  File,
  Image,
  Video,
  Music,
} from "lucide-react";

const stats = [
  {
    title: "总文件数",
    value: "1,234",
    change: "+12%",
    icon: FileText,
  },
  {
    title: "存储使用",
    value: "45.2 GB",
    change: "+5.3%",
    icon: HardDrive,
  },
  {
    title: "本月上传",
    value: "156",
    change: "+23%",
    icon: Upload,
  },
  {
    title: "活跃用户",
    value: "89",
    change: "+8%",
    icon: TrendingUp,
  },
];

const recentFiles = [
  { name: "项目文档.pdf", type: "PDF", size: "2.4 MB", date: "2 分钟前" },
  { name: "设计稿-v3.fig", type: "Figma", size: "15.8 MB", date: "15 分钟前" },
  { name: "会议记录.docx", type: "Word", size: "856 KB", date: "1 小时前" },
  { name: "产品截图.png", type: "Image", size: "3.2 MB", date: "2 小时前" },
  { name: "演示视频.mp4", type: "Video", size: "128 MB", date: "昨天" },
];

const fileTypes = [
  { type: "文档", count: 456, icon: File, color: "bg-blue-500" },
  { type: "图片", count: 321, icon: Image, color: "bg-green-500" },
  { type: "视频", count: 89, icon: Video, color: "bg-purple-500" },
  { type: "音频", count: 67, icon: Music, color: "bg-orange-500" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">欢迎回来，这是您的文件管理概览</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">{stat.change}</span> 较上月
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>最近文件</CardTitle>
            <CardDescription>您最近访问或上传的文件</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentFiles.map((file) => (
                <div
                  key={file.name}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {file.size}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{file.type}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {file.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>文件类型分布</CardTitle>
            <CardDescription>按类型统计的文件数量</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {fileTypes.map((item) => (
                <div key={item.type} className="flex items-center gap-4">
                  <div className={`rounded-md p-2 ${item.color}`}>
                    <item.icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{item.type}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.count} 个文件
                      </p>
                    </div>
                    <div className="mt-1 h-2 w-full rounded-full bg-secondary">
                      <div
                        className={`h-2 rounded-full ${item.color}`}
                        style={{
                          width: `${(item.count / 456) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
