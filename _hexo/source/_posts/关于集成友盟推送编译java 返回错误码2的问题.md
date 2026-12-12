---
title: 关于集成友盟推送编译java 返回错误码2的问题
id: 425
permalink: archives/425/
categories:
  - Android and IOS
date: 2015-07-14 23:10:00
tags:
---

以前集成过友盟推送，以为几分钟就搞定，今天折腾了一下，没想到Android studio中报错如下：<!--more-->

Error:Execution failed for task ':app:dexDebug' .com.android.ide.common.process.ProcessException:
org.gradle.process.internal.ExecException:
Process 'command 'C:\Program Files\Java\jdk1.7.0_25\bin\java.exe'' finished with non-zero exit value 2

真是奇怪，完全没有头绪，去so上查了查，有2种说法，第一种是dex超过65K的问题，吓得我赶紧删了一些没用的lib，然后加了个build.gradle的defaultConfig中添加了multiDexEnabled true

依然编译不过，但报的是另一个奇怪的错误，什么umeng message a.class 的一个文件重复了。回想起引起java编译返回2的第二种说法是引用了重复的包，查了一下，似乎没有。

百思不得其解的时候，瞅了眼 External Libraies中有一个奇怪的message-1.41,什么鬼。
原来原来，我在项目里也集成了友盟的反馈，按照官方文档，没下载推送的jar包，而是在build.gradle
中添加了如下依赖：

compile 'com.umeng:fb:5.3.0'

按理说吧，都什么年代了，包管理自然要这样，下jar包copy到工程里太落后。没想到，友盟反馈是和推送相关的，直接下载了推送，于是和我添加的冲突了！

先删掉了自己加的推送jar，结果编译能过，收不到推送，说是找不到so文件之类的。

于是只能愤怒的删掉compile 'com.umeng:fb:5.3.0' 然后从官方处下载友盟反馈的jar包集成到项目里，推送和反馈就OK了。

友盟你坑我，按照你官方文档都冲突。。。
