package FileSystem;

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
    String dir = "D:\\";

    @Override
    public void actionPerformed(ActionEvent e) {

        Object obj = e.getSource();
        if (obj instanceof JButton) {
            System.out.println("点击了按钮");
            String path = e.getActionCommand();
            fileUI.showUI(path);

        } else if (obj instanceof JMenuItem jmi) {
            System.out.println("点击了菜单");
            //JMenuItem jmi = (JMenuItem) obj;
            String Text = e.getActionCommand();

            if(Text.equals("打开")){
                String abpath=jmi.getToolTipText();
                File file=new File(abpath);
                //System.out.println("路径"+abpath);
                if(file.isFile()){
                    //System.out.println("文件"+abpath);
                    try {
                        Desktop.getDesktop().open(file);
                    } catch (IOException ex) {
                        throw new RuntimeException(ex);
                    }
                }else if (file.isDirectory() ) {
                    //新打开一个窗口显示该目录下的文件
                    System.out.println("目录"+abpath);
                    //dir=abpath;
                    fileUI.showUI(abpath);
                }
                return;
            }
            if (Text.equals("新建文件")) {
                String fileName = JOptionPane.showInputDialog(null, "请输入文件名");
                File file = new File(dir + fileName);
                try {
                    file.createNewFile();
                    System.out.println("文件创建成功");
                } catch (IOException ex) {
                    throw new RuntimeException(ex);
                }
            } else if (Text.equals("新建文件夹")) {
                String dirName = JOptionPane.showInputDialog(null, "请输入文件夹名");
                File dirFile = new File(dir + dirName);
                try {
                    dirFile.mkdir();
                    System.out.println("文件夹创建成功");
                } catch (Exception ex) {
                    throw new RuntimeException(ex);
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
                    if (file.exists()) {
                        file.delete();
                        System.out.println("删除成功");
                    }
                }
                //fileUI.jf.dispose();
                //fileUI.showUI(dir);
            }
            FileFrame fileFrame=FileFrameMap.get(jmi.getToolTipText());
            fileFrame.dispose();//销毁之前的窗体对象
            fileUI.showUI(jmi.getToolTipText());//重新创建新的窗体对象

        }
    }

    @Override
    public void mousePressed(MouseEvent e) {
        //instanceof 判断对象是否是某个类的实例
        Object obj = e.getSource();
        int btnorder = e.getButton();
        //鼠标在标签上点击
        if (obj instanceof JLabel) {
            System.out.println("点击了标签");
            JLabel jla = (JLabel) obj;
            String path = jla.getToolTipText();
            if (btnorder == 1) {
                if (e.getClickCount() == 2) {
                    //JLabel jla = (JLabel) obj;
                    File file = new File(jla.getToolTipText());
                    try {
                        Desktop.getDesktop().open(file);
                    } catch (IOException ex) {
                        throw new RuntimeException(ex);
                    }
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
            //String path = ((JButton) obj).getToolTipText();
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
                 CtrlBtn ctrlBtn =(CtrlBtn) btn;//将按钮转为自己实现的按钮类型
                 String addressPath = ctrlBtn.jtf.getText();//获取输入途径，用来创建一个新窗体
                 File file = new File(addressPath);
                 if(!file.exists()){
                     JOptionPane.showMessageDialog(null,"路径不存在",
                             "错误",JOptionPane.ERROR_MESSAGE);
                 }else {
                     if (file.isFile()){
                         try {
                             Desktop.getDesktop().open(file);
                         } catch (IOException ex) {
                             throw new RuntimeException(ex);
                         }
                     }else {
                         fileUI.showUI(addressPath);
                     }
                 }
             }
        }
        //鼠标在窗体上点击
        else if (obj instanceof FileFrame jf) {
            System.out.println("点击了窗体");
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

//    @Override
//    public void mouseReleased(MouseEvent e) {
//
//    }
//
//    @Override
//    public void mouseEntered(MouseEvent e) {
//
//    }
//
//    @Override
//    public void mouseExited(MouseEvent e) {
//
//    }
//
//    @Override
//    public void mouseClicked(MouseEvent e) {
//    }
//}
