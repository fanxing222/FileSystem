package com.filesystem.swing;

import javax.swing.*;
import java.awt.*;

public class CtrlBtn extends JButton {
    JTextField jtf;

    public CtrlBtn(String text){
        super(text);
    }

    public void setJtf(JTextField jtf){
        this.jtf=jtf;
    }
}
