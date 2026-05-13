package com.filesystem.swing;

import com.filesystem.dto.FileInfo;
import com.filesystem.service.FileService;

import javax.swing.*;
import java.awt.*;
import java.io.File;
import java.util.HashMap;
import java.util.List;

public class FileUI {
    ImageIcon imgdir;
    ImageIcon imgfile;
    HashMap<String,FileFrame> FileFrameMap=new HashMap<>();
    FileListener fl=new FileListener();
    FileService fileService;
    String dir;

    // 获取跨平台默认目录 / Get cross-platform default directory
    private static String getDefaultDir() {
        String os = System.getProperty("os.name", "").toLowerCase();
        if (os.contains("win")) {
            return "D:\\";
        }
        return "/tmp";
    }

    // 加载图标（容错）/ Load icon with fallback
    private ImageIcon loadIcon(String path) {
        File file = new File(path);
        if (file.exists()) {
            return new ImageIcon(path);
        }
        return null;
    }

    // 无参构造器：Swing 独立模式，无需 Spring 容器
    public FileUI(){
        this.dir = getDefaultDir();
        this.imgdir = loadIcon("C:\\Users\\zgr\\Pictures\\Screenshots\\屏幕截图 2025-11-23 162000.png");
        this.imgfile = loadIcon("C:\\Users\\zgr\\Pictures\\Screenshots\\屏幕截图 2025-11-23 162019.png");
        this.fileService = new FileService();
        fl.fileService = this.fileService;
        showUI(dir);
    }

    // 有参构造器：Spring Boot 模式，注入 FileService
    public FileUI(FileService fileService){
        this.dir = getDefaultDir();
        this.imgdir = loadIcon("C:\\Users\\zgr\\Pictures\\Screenshots\\屏幕截图 2025-11-23 162000.png");
        this.imgfile = loadIcon("C:\\Users\\zgr\\Pictures\\Screenshots\\屏幕截图 2025-11-23 162019.png");
        this.fileService = fileService;
        fl.fileService = fileService;
        showUI(dir);
    }

    // 缩放图标方法
    private ImageIcon scaleIcon(ImageIcon icon, int width, int height) {
        if (icon == null || icon.getImage() == null) return icon;
        Image scaledImg = icon.getImage().getScaledInstance(width, height, Image.SCALE_SMOOTH);
        return new ImageIcon(scaledImg);
    }

    // 创建文件名小框方法
    private JLabel filenameLabel(String fileName){
        JLabel jla=new JLabel(fileName);
        jla.setHorizontalAlignment(JLabel.CENTER);
        jla.setFont(new Font("微软雅黑", Font.PLAIN, 11));
        jla.setPreferredSize(new Dimension(90, 18));
        jla.setBorder(BorderFactory.createLineBorder(Color.LIGHT_GRAY));
        jla.setBackground(new Color(245, 245, 245));
        jla.setOpaque(true);
        return jla;
    }

    public void showUI(String dir) {
        FileFrame jf= new FileFrame();
        jf.setDir(dir);
        FileFrameMap.put(dir,jf);
        jf.setTitle("File System");
        jf.setSize(1200, 800);
        jf.setLocationRelativeTo(null);
        jf.setLayout(new BorderLayout());
        jf.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);

        //创建north区域面板
        JPanel northPanel=new JPanel();
        northPanel.setLayout(new FlowLayout(FlowLayout.CENTER,20, 20));
        northPanel.setPreferredSize(new Dimension(1200,60));
        northPanel.setBorder(BorderFactory.createEtchedBorder());
        northPanel.setBackground(new Color(240,240,240));

        JLabel pathJla=new JLabel("当前目录");
        pathJla.setFont(new Font("微软雅黑",Font.PLAIN,20));
        JTextField pathJtf=new JTextField(30);
        pathJtf.setFont(new Font("微软雅黑",Font.PLAIN,20));
        pathJtf.setText(dir);
        pathJtf.setEnabled(true);

        CtrlBtn goBtn=new CtrlBtn("前往");
        JTextField searchjtf=new JTextField(30);
        JButton searchBtn=new JButton("搜索");

        goBtn.setActionCommand("前往");
        goBtn.addMouseListener(fl);
        goBtn.setJtf(pathJtf);

        searchBtn.setActionCommand("搜索");
        searchBtn.addMouseListener(fl);

        northPanel.add(pathJla);
        northPanel.add(pathJtf);
        northPanel.add(goBtn);
        northPanel.add(searchjtf);
        northPanel.add(searchBtn);

        jf.add(northPanel,BorderLayout.NORTH);

        JPanel centerPanel=new JPanel();
        centerPanel.setLayout(new FlowLayout(FlowLayout.CENTER, 20, 30));
        jf.add(centerPanel,BorderLayout.CENTER);

        // 使用 FileService 获取文件列表
        List<FileInfo> files = fileService.listFiles(dir);
        Dimension dim=new Dimension(100, 100);
        for (FileInfo fileInfo : files) {
            if(fileInfo.isDirectory()) {
                JButton btn=new JButton();
                btn.setLayout(new BorderLayout());
                btn.setActionCommand(fileInfo.getAbsolutePath());
                btn.setPreferredSize(dim);
                btn.setToolTipText(fileInfo.getName());
                btn.setBackground(Color.WHITE);

                btn.setBorder(BorderFactory.createEmptyBorder(5, 5, 5, 5));

                ImageIcon scaledDirIcon = scaleIcon(imgdir, 65, 65);
                JLabel iconLabel = new JLabel(scaledDirIcon);
                iconLabel.setHorizontalAlignment(JLabel.CENTER);
                btn.add(iconLabel, BorderLayout.NORTH);

                JLabel fileNameLabel = filenameLabel(fileInfo.getName());
                btn.add(fileNameLabel, BorderLayout.SOUTH);

                centerPanel.add(btn);
                btn.addActionListener(fl);
                btn.addMouseListener(fl);
            } else if(fileInfo.isFile()) {
                JLabel jla=new JLabel();
                jla.setLayout(new BorderLayout());
                jla.setPreferredSize(dim);
                jla.setToolTipText(fileInfo.getAbsolutePath());
                jla.setOpaque(true);
                jla.setBackground(Color.LIGHT_GRAY);

                jla.setBorder(BorderFactory.createEmptyBorder(5, 5, 5, 5));

                ImageIcon scaledFileIcon = scaleIcon(imgfile, 65, 65);
                JLabel iconLabel = new JLabel(scaledFileIcon);
                iconLabel.setHorizontalAlignment(JLabel.CENTER);
                jla.add(iconLabel, BorderLayout.NORTH);

                JLabel fileNameLabel = filenameLabel(fileInfo.getName());
                jla.add(fileNameLabel, BorderLayout.SOUTH);

                centerPanel.add(jla);
                jla.addMouseListener(fl);
            }
        }
        jf.setVisible(true);

        jf.addMouseListener(fl);

        fl.fileUI=this;
        fl.FileFrameMap = FileFrameMap;
    }
    public static void main(String[] args) {
        new FileUI();
    }
}
