---
title: cocos2d-x IOS平台上添加admob广告
id: 149
permalink: archives/149/
categories:
  - Android and IOS
date: 2013-03-07 20:56:23
tags:
---

google了半天都没解决，广告始终不出来~~~在cocoachina 和stackoverflow上发问也没人理，只好自己

折腾解决。。。

<!--more-->

1.首先保持你的IOS设备网络连接OK。

2.拷贝你的admob app id。

3.需要拿到你的IOS设备的标示符。由于IOS6和IOS5之前的不一样，需要写一段code测试。

&nbsp;

if (NSClassFromString(@"ASIdentifierManager")) {

NSLog(@"GoogleAdMobAdsSDK ID for testing: %@" ,

[[[ASIdentifierManager sharedManager]

advertisingIdentifier] UUIDString]);

} else {

NSLog(@"GoogleAdMobAdsSDK ID for testing: %@" ,

[[UIDevicecurrentDevice] uniqueIdentifier]);

}

&nbsp;

让IPAD或者IOS设备运行这段代码，然后在log中copy设备标示符。

&nbsp;

4.修改AppController.mm的didFinishLaunchingWithOptions函数如下：

&nbsp;

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {

&nbsp;

// Override point for customization after application launch.

&nbsp;

// Add the view controller's view to the window and display.

window = [[UIWindowalloc] initWithFrame: [[UIScreenmainScreen] bounds]];

EAGLView *__glView = [EAGLView viewWithFrame: [window bounds]

pixelFormat: kEAGLColorFormatRGBA8

depthFormat: GL_DEPTH_COMPONENT16

preserveBackbuffer: NO

sharegroup: nil

multiSampling: NO

numberOfSamples: 0 ];

&nbsp;

// Use RootViewController manage EAGLView

viewController = [[RootViewControlleralloc] initWithNibName:nilbundle:nil];

viewController.wantsFullScreenLayout = YES;

viewController.view = __glView;

bannerView_ = [[GADBannerViewalloc] initWithAdSize:kGADAdSizeBanner];

bannerView_.rootViewController = viewController;

bannerView_.adUnitID = @"YOU APP ID";

GADRequest *request = [GADRequest request];

request.testing = YES;

request.testDevices = [NSArray arrayWithObjects:

GAD_SIMULATOR_ID,

@"YOU IPAD IDF",

nil];

&nbsp;

// Set RootViewController to window

[windowaddSubview: viewController.view];

[viewController.viewaddSubview: bannerView_];

[viewController.viewbringSubviewToFront:bannerView_];

[windowmakeKeyAndVisible];

[[UIApplicationsharedApplication] setStatusBarHidden: YES];

[bannerView_ loadRequest: request];

cocos2d::CCApplication::sharedApplication()-&gt;run();

returnYES;

}

&nbsp;

5\. 哈哈哈，广告出来了~~ 终于出了了。。。 让我好多天都没睡好的死广告呀。。。
