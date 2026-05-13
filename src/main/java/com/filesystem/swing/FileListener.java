package com.filesystem.swing;

import com.filesystem.service.FileService;

import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.io.File;
import java.io.IOException;
import java.util.HashMap;

public class FileListener extends MouseAdapter implements ActionListener, MouseListener {
    public JTextField pathjtf;
    public HashMap<String,FileFrame> FileFrameMap;
    FileUI fileUI;
    FileService fileService;
    String dir = System.getProperty("os.name", "").toLowerCase().contains("win") ? "D:\\" : "/tmp";

    @Override
    public void actionPerformed(ActionEvent e) {

        Object obj = e.getSource();
        if (obj instanceof JButton) {
            System.out.println("点击了按钮");
            String path = e.getActionCommand();
            fileUI.showUI(path);

        } else if (obj instanceof JMenuItem jmi) {
            System.out.println("点击了菜单");
            String Text = e.getActionCommand();

            if(Text.equals("打开")){
                String abpath=jmi.getToolTipText();
                File file=new File(abpath);
                if(file.isFile()){
                    fileService.openFile(abpath);
                }else if (file.isDirectory() ) {
                    System.out.println("目录"+abpath);
                    fileUI.showUI(abpath);
                }
                return;
            }
            if (Text.equals("新建文件")) {
                String fileName = JOptionPane.showInputDialog(null, "请输入文件名");
                if (fileName != null && !fileName.trim().isEmpty()) {
                    fileService.createFile(dir, fileName);
                    System.out.println("文件创建成功");
                }
            } else if (Text.equals("新建文件夹")) {
                String dirName = JOptionPane.showInputDialog(null, "请输入文件夹名");
                if (dirName != null && !dirName.trim().isEmpty()) {
                    fileService.createDirectory(dir, dirName);
                    System.out.println("文件夹创建成功");
                }
            }else if (Text.equals("刷新")){
                fileUI.showUI(dir);
            }
            else if (Text.equals("删除")) {
                int result = JOptionPane.showConfirmDialog(null, "确定删除吗？");
                if (result == JOptionPane.YES_OPTION) {
                    String path = jmi.getToolTipText();
                    File file = new File(path);
                    jmi.setToolTipText(file.getParent());
                    fileService.deleteFile(path);
                    System.out.println("删除成功");
                }
            }
            FileFrame fileFrame=FileFrameMap.get(jmi.getToolTipText());
            if (fileFrame != null) {
                fileFrame.dispose();
            }
            fileUI.showUI(jmi.getToolTipText());

        }
    }

    @Override
    public void mousePressed(MouseEvent e) {
        Object obj = e.getSource();
        int btnorder = e.getButton();
        //鼠标在标签上点击
        if (obj instanceof JLabel) {
            System.out.println("点击了标签");
            JLabel jla = (JLabel) obj;
            String path = jla.getToolTipText();
            if (btnorder == 1) {
                if (e.getClickCount() == 2) {
                    fileService.openFile(jla.getToolTipText());
                }
            }
            else if (btnorder == 3) {
                System.out.println("点击了右键");
                JPopupMenu jpm = new JPopupMenu();
                String[] menuStr = {"打开","删除","复制","粘贴", "重命名","刷新"};
                for (int i = 0; i < menuStr.length; i++) {
                    JMenuItem jmi = new JMenuItem(menuStr[i]);
                    jmi.addActionListener(this);
                    jpm.add(jmi);
                    jmi.setToolTipText(path);
                }
                jpm.show(e.getComponent(), e.getX(), e.getY());
            }
        }
        //鼠标在按钮上点击
        else if (obj instanceof JButton btn) {
            String Text = btn.getActionCommand();
            System.out.println("点击了按钮");
            String abpath = ((JButton) obj).getActionCommand();
             if (btnorder == 3) {
                System.out.println("点击了右键");
                JPopupMenu jpm = new JPopupMenu();
                String[] menuStr = {"打开","删除","复制","粘贴", "重命名","刷新"};
                for (int i = 0; i < menuStr.length; i++) {
                    JMenuItem jmi = new JMenuItem(menuStr[i]);
                    jmi.addActionListener(this);
                    jpm.add(jmi);
                    jmi.setToolTipText(abpath);
                }
                jpm.show(e.getComponent(), e.getX(), e.getY());
            }
             if (Text.equals("前往")){
                 CtrlBtn ctrlBtn =(CtrlBtn) btn;
                 String addressPath = ctrlBtn.jtf.getText();
                 File file = new File(addressPath);
                 if(!file.exists()){
                     JOptionPane.showMessageDialog(null,"路径不存在",
                             "错误",JOptionPane.ERROR_MESSAGE);
                 }else {
                     if (file.isFile()){
                         fileService.openFile(addressPath);
                     }else {
                         fileUI.showUI(addressPath);
                     }
                 }
             }
        }
        //鼠标在窗体上点击
        else if (obj instanceof FileFrame jf) {
            System.out.println("点击了窗体");
            // 修复 dir bug：从当前窗体获取实际目录
            this.dir = jf.getDir();
            if (btnorder == 3) {
                JPopupMenu jpm = new JPopupMenu();
                String[] menuStr = {"新建文件", "新建文件夹", "刷新"};
                for (int i = 0; i < menuStr.length; i++) {
                    JMenuItem jmi = new JMenuItem(menuStr[i]);
                    jmi.addActionListener(this);
                    jmi.setToolTipText(jf.getDir());
                    jpm.add(jmi);
                }
                jpm.show(jf, e.getX(), e.getY());
            }
        }
    }
}
