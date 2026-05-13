package FileSystem;

import javax.swing.*;
import java.awt.*;
import java.io.File;
import java.util.HashMap;

public class FileUI {
    ImageIcon imgdir=new ImageIcon("C:\\Users\\zgr\\Pictures\\Screenshots\\屏幕截图 2025-11-23 162000.png");
    ImageIcon imgfile=new ImageIcon("C:\\Users\\zgr\\Pictures\\Screenshots\\屏幕截图 2025-11-23 162019.png");
    HashMap<String,FileFrame> FileFrameMap=new HashMap<>();
    FileListener fl=new FileListener();
    String dir="D:\\";

    public FileUI(){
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
        jf.setLayout(new BorderLayout());//使用BorderLayout作为主布局
        jf.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);//关闭时销毁在内存中的对象
        //jf.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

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

        jf.add(northPanel,BorderLayout.NORTH);//添加到north区域

        JPanel centerPanel=new JPanel();
        centerPanel.setLayout(new FlowLayout(FlowLayout.CENTER, 20, 30));
        jf.add(centerPanel,BorderLayout.CENTER);

        File dir2=new File(dir);
        File[] files = dir2.listFiles();
        Dimension dim=new Dimension(100, 100);
        for (int i = 0; i < files.length; i++) {
            File file2=files[i];
            System.out.println(file2.getName());
            if(file2.isHidden()){
                continue;
            }else if(file2.isFile()){
                JLabel jla=new JLabel();
                jla.setLayout(new BorderLayout());
                jla.setPreferredSize(dim);
                jla.setToolTipText(file2.getAbsolutePath());
                jla.setOpaque(true);
                jla.setBackground(Color.LIGHT_GRAY);

                // 添加入边距（避免图标/小框贴组件边缘）
                jla.setBorder(BorderFactory.createEmptyBorder(5, 5, 5, 5));

                // 图标放在 NORTH 区域（上方）
                ImageIcon scaledFileIcon = scaleIcon(imgfile, 65, 65);
                JLabel iconLabel = new JLabel(scaledFileIcon);
                iconLabel.setHorizontalAlignment(JLabel.CENTER); // 图标水平居中
                jla.add(iconLabel, BorderLayout.NORTH);

                // 文件名小框放在 SOUTH 区域（下方）
                JLabel fileNameLabel = filenameLabel(file2.getName());
                jla.add(fileNameLabel, BorderLayout.SOUTH);

                centerPanel.add(jla);
                jla.addMouseListener(fl);
            } else if (file2.isDirectory()) {
                JButton btn=new JButton();
                btn.setLayout(new BorderLayout());
                btn.setActionCommand(file2.getAbsolutePath());
                btn.setPreferredSize(dim);
                btn.setToolTipText(file2.getName());
                btn.setBackground(Color.WHITE);

                // 添加入边距（避免图标/小框贴组件边缘）
                btn.setBorder(BorderFactory.createEmptyBorder(5, 5, 5, 5));


                // 图标放在 NORTH 区域（上方）
                ImageIcon scaledDirIcon = scaleIcon(imgdir, 65, 65);
                JLabel iconLabel = new JLabel(scaledDirIcon);
                iconLabel.setHorizontalAlignment(JLabel.CENTER); // 图标水平居中
                btn.add(iconLabel, BorderLayout.NORTH);

                // 文件名小框放在 SOUTH 区域（下方）
                JLabel fileNameLabel = filenameLabel(file2.getName());
                btn.add(fileNameLabel, BorderLayout.SOUTH);

                centerPanel.add(btn);
                btn.addActionListener(fl);
                btn.addMouseListener(fl);
            }
        }
        jf.setVisible(true);

        jf.addMouseListener(fl);

        fl.fileUI=this;
        fl.FileFrameMap = FileFrameMap;
        //fl.SetFileUI(this);
    }
    public static void main(String[] args) {
        new FileUI();
    }
}
