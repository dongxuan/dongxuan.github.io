---
title: Scheme language
tags:
- markdown
id: 423
permalink: archives/423/
categories:
- Programing Language
date: 2013-07-16 13:48:39
---

## Scheme 学习笔记 v0.1 <!--more-->

- 7/16/2013 更新第一版

* * *

### 注释

- 单行注释： ; XXXXXXXXX ;; XXXX 会输出到Doxygen的文档中 #！也可以注释
- 多行注释： #| XXXXXXXXX |#（sx中 )　（scheme中是 #！ ！#）

### 语言块： （XXX） 用小括号括起来.当然也可以使用[ ] 或者 {} 来替换小括号，但注意匹配。

### 变量

- 变量定义： (#define x 10)
- 变量赋值： (set! x 100)
- 变量没有类型：

- boolean型： #t 和 #f 。 操作符: not 对于非boolean型的变量， (not xxxx) 永远返回 #f ， 换句话说，XXXX永远被当做#t
- number型：分为四种
  - 整型 （#define x 10）
  - 浮点数 (#define x 10.77777)
  - 复数 (#define x 2+10i)
  - 分数 (#define x 222/7 )
> **进制表示： #b(二进制) #o（八进制） #d（十进制，可忽略） #x（十六进制） 如： #b1010**
> number? 可用来判定变量是否为number类型

- char型： Scheme 中的字符都以#\开头 . 一般分为2类：
1.普通字符： #\c =&gt; 字母c ， #\A =&gt; A
2.特殊字符： 所谓特殊字符就是无法可视化的表现出来的字符，需要用一个英文单词来描述。如果空格（#\space），换行（#\newline），tab（#\tab)
> 另外，字符也可以使用ascii码来表示，#\NN, NN代表其ascii码，如#\x20(16进制)表示#\space

- 字符的操作：

```scheme
(define c #\c)  ; 定义
(char?  c)  => #t  ;  判定是否是字符
; 比较大小    (char=? #\a #\a)  => #t
(char<? #\a #\b)  => #t
(char>=? #\a #\b) => #f
；忽略大小写比较大小    (char-ci=? #\a #\A) => #t
(char-ci<? #\a #\B) => #t
; 大小写转换
(char-downcase #\A) => #\a
(char-upcase #\a)   => #\A
```

- symbol型： 上述类型都属于自求值类型，所谓自求值类型是当你引用它时候，它返回的是自身的值。简单理解就是你在控制台输入某个变量，控制台会返回相应的值。
而symbol型只是一种标识符，通常用来做枚举。
  - 以'开头的 'xy =&gt; xy
  - 以quote开头的 （两者等价，表示引用过的部分不计算) （quote xy) =&gt; xy
- symbol类型的操作：

```scheme
(symbol? 'xyz)  => #t ；判定是否是symbol类型
(eqv? 'AAA 'aaa)  => #f  ; 比较
(string->symbol "aaa") => aaa ; string转符号    ; symbol类型做枚举的例子
(define (my-fun type)
       (case  type
            ((create
                ; do something
          )     (my-fun ‘create)
```

> symbol是区分大小写的
- 复合类型：

- string: 相关操作(字符串出现引号要用反斜杠转义）
  - (string-length x)
  - (string-set! x index #\p) 更改x index处的字符为p
  - (string-ref x 3) 获取x下标为3的字符索引
- pair：点对
  - 使用 cons来定义：(define x (cons 1 2))
  - 第一个元素称为car，第二个元素称为cdr
  - (car x) (cdr x)
  - (set-car! x 2) (set-cdr! x 5) 更改元素
- list：列表
  - (define x (list 1 2 3 4))
  - (define x (make-list 5 6) x为5个6的列表
  - (list-ref x 5) 取列表第五项
  - (list-set! x 5 1) 设置列表第五项
  - list的本质就是pair，可以使用car,cdr等操作
- vector : 向量。和列表很像，但是比列表更节省空间
  - (define x (vector 1 2 3 4)) 或者 ( define x #(1 2 3 4) )
  - vector-ref vector-set! vector-length 和 list一样

### 比较

- eq? 表示两个参数指向同一对象
- eqv? 和eq? 相同
- equals? 两个对象具有相同的数据结构并且内容相同

### 数学运算

- max, min, abs, expt （乘方）

```scheme
(max 1 3 4 5)  => 5
(min 1 2 4 3)  => 1
(abs -1) => 1
```

### 自定义操作符（函数）

- (define fun (lambda ( arg1 arg2 ...) process ) )
- 简化版 (define (fun (arg1 arg2) process))
- procedure? 判断是否为过程

### 流程控制

- (begin xxxxx ) 语句块
- (if cond xxxx xxxx2)

### let相关用法

define定义的变量是全局的，使用let可以定义局部的变量：

```scheme
(let       (
       (x  1)
       (y  1)    ; 定义的局部变量
   )
   (.....)    ; 中间的过程
)
```

### object

- 定义一个类有两种方式：
  - 不继承：(define (opt) (object body))
  - 继承： (define (opt) (inherit parent-class body))
> 换句话说，使用 object 运算或者 inherit运算可以产生一个新对象。

- body中的成员：
  - （private member-variable value） 定义私有成员变量
  - （private (method arg-list)） 定义私有成员函数
  - （public member-variable value） 定义公有成员变量
  - （public (method arg-list)） 定义公有成员函数
  - （public/mutable member-variable value）表示该成员可以被覆盖
  - （public/mutable (method arg-list)） 表示该成员函数可以被覆盖
  - （public/override member-variable value）inherit中使用，表示该成员可被覆盖
  - （public/override (method arg-list)） inherit中使用表示该成员函数被覆盖
  - this代表object本身，是一个特殊的符号。

- 构造对象，直接调用 object 或者 inherit 即可。
- 对象方法的调用：
  - （send x method arg-list）调用本类的方法
  - （send/super x method arg-list) 调用父类的方法

- 对象成员的获取与修改：
  - （get x variable）=&gt; 获取
  - (object-set! object member value) =&gt; 修改

- inspect函数：修改类的成员却不产生新类（相当于匿名类）。使用方法： (inspect object statements ) → object
> statements是用（）扩起来的一段语句，可以在这里重新定义覆盖object里的方法。

- object-members 返回所有public函数的列表。 (object-members object) → list
- delete : 删除对象：
  - (object-delete! object ) 外部删除
  - (object-delete! ) 内部删除

- 对象的引用：
  - 平常的使用对象称之为强引用，如果你的引用符号存在，对象就一直存在。
  - 使用weak返回对象的弱引用，对对象不再持有。
  - (weak object ) =&gt; 返回object的弱引用。
  - (weak object function ) =&gt; function是一个回调函数，当object被销毁的时候function会被调用。
