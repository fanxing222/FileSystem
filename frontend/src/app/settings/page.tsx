import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Bell, Shield, Palette } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">设置</h1>
        <p className="text-muted-foreground">管理您的账户和应用设置</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <CardTitle>个人信息</CardTitle>
            </div>
            <CardDescription>更新您的个人资料</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">用户名</label>
              <Input placeholder="输入用户名" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">邮箱</label>
              <Input placeholder="输入邮箱" type="email" />
            </div>
            <Button>保存更改</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              <CardTitle>通知设置</CardTitle>
            </div>
            <CardDescription>管理通知偏好</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">邮件通知</p>
                <p className="text-sm text-muted-foreground">
                  接收上传完成通知
                </p>
              </div>
              <Button variant="outline">启用</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">浏览器通知</p>
                <p className="text-sm text-muted-foreground">
                  接收实时推送通知
                </p>
              </div>
              <Button variant="outline">启用</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <CardTitle>安全设置</CardTitle>
            </div>
            <CardDescription>管理账户安全</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">修改密码</p>
                <p className="text-sm text-muted-foreground">
                  定期更新密码以保证安全
                </p>
              </div>
              <Button variant="outline">修改</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">两步验证</p>
                <p className="text-sm text-muted-foreground">
                  增强账户安全性
                </p>
              </div>
              <Button variant="outline">设置</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              <CardTitle>外观设置</CardTitle>
            </div>
            <CardDescription>自定义界面外观</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">主题</p>
                <p className="text-sm text-muted-foreground">
                  选择浅色或深色主题
                </p>
              </div>
              <Button variant="outline">浅色</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">语言</p>
                <p className="text-sm text-muted-foreground">
                  选择界面语言
                </p>
              </div>
              <Button variant="outline">中文</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
