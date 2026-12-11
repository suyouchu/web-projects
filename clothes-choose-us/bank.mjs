export default {
  "version": "2.0-draft",
  "axes": [
    {
      "id": "budget",
      "layer": "资源",
      "cn": "经济资源",
      "en": "Perceived clothing budget latitude",
      "high": {
        "letter": "R",
        "term": "Resource latitude",
        "meaning": "预算较有余地"
      },
      "low": {
        "letter": "P",
        "term": "Purchasing constraint",
        "meaning": "预算余地较小"
      },
      "questions": [
        {
          "id": "budget_1",
          "prompt": "我需要添件常穿的衣服时，预算通常允许我在几款之间选。"
        },
        {
          "id": "budget_2",
          "prompt": "想试一次平时少穿的风格时，我通常负担得起这次尝试。"
        },
        {
          "id": "budget_3",
          "prompt": "喜欢的裤子要另外花钱改裤长时，我通常付得起这笔费用。"
        }
      ]
    },
    {
      "id": "knowledge",
      "layer": "资源",
      "cn": "文化知识",
      "en": "Self-reported clothing knowledge",
      "high": {
        "letter": "K",
        "term": "Knowledgeable",
        "meaning": "选衣知识较熟悉"
      },
      "low": {
        "letter": "D",
        "term": "Domain unfamiliarity",
        "meaning": "选衣知识较陌生"
      },
      "questions": [
        {
          "id": "knowledge_1",
          "prompt": "看到喜欢的穿法，我知道用什么词找到相近的例子。"
        },
        {
          "id": "knowledge_2",
          "prompt": "两件上衣看起来很像时，我能说出它们做法上的具体差别。"
        },
        {
          "id": "knowledge_3",
          "prompt": "朋友问我衣服上一个熟悉的细节有什么用，我能用自己的话解释。"
        }
      ]
    },
    {
      "id": "network",
      "layer": "资源",
      "cn": "社会关系",
      "en": "Access to clothing-related social resources",
      "high": {
        "letter": "C",
        "term": "Contact access",
        "meaning": "有较多可求助的联系"
      },
      "low": {
        "letter": "W",
        "term": "Weak network access",
        "meaning": "可求助的联系较少"
      },
      "questions": [
        {
          "id": "network_1",
          "prompt": "想找某类衣服时，我有可以请教的人。"
        },
        {
          "id": "network_2",
          "prompt": "临时缺一件活动要穿的衣服时，我知道可以向谁借。"
        },
        {
          "id": "network_3",
          "prompt": "想进一个交换旧衣或分享穿搭的群聊时，我有认识的人可以引荐。"
        }
      ]
    },
    {
      "id": "recognition",
      "layer": "资源",
      "cn": "圈层声望",
      "en": "Peer recognition of clothing judgments",
      "high": {
        "letter": "V",
        "term": "Valued advice",
        "meaning": "意见较常被参考"
      },
      "low": {
        "letter": "Q",
        "term": "Quiet advisory role",
        "meaning": "意见较少被参考"
      },
      "questions": [
        {
          "id": "recognition_1",
          "prompt": "有人在两件衣服之间拿不准时，会主动来问我。"
        },
        {
          "id": "recognition_2",
          "prompt": "我给过穿搭建议，对方后来照着试过。"
        },
        {
          "id": "recognition_3",
          "prompt": "身边人会把想问穿搭问题的人介绍来找我。"
        }
      ]
    },
    {
      "id": "form",
      "layer": "判断",
      "cn": "形式与材质",
      "en": "Influence of visual and material features",
      "high": {
        "letter": "F",
        "term": "Form",
        "meaning": "外观材质影响较大"
      },
      "low": {
        "letter": "N",
        "term": "Neutrality",
        "meaning": "外观材质影响较小"
      },
      "questions": [
        {
          "id": "form_1",
          "prompt": "同款外套，尺码、价格都相同，只有配色不同。配色会多大程度影响你选哪件？"
        },
        {
          "id": "form_2",
          "prompt": "两件衬衫穿着一样舒服，一件线条利落，另一件轮廓圆润。外形差别会多大程度影响你的选择？"
        },
        {
          "id": "form_3",
          "prompt": "两条裤子穿感相似，一条布面平滑，另一条能看见明显纹理。这种视觉差别对你的选择有多大影响？"
        }
      ]
    },
    {
      "id": "body",
      "layer": "判断",
      "cn": "身体与穿着体验",
      "en": "Influence of embodied wearing experience",
      "high": {
        "letter": "B",
        "term": "Body",
        "meaning": "上身体验影响较大"
      },
      "low": {
        "letter": "T",
        "term": "Tolerance",
        "meaning": "上身体验影响较小"
      },
      "questions": [
        {
          "id": "body_1",
          "prompt": "外套站着照镜子很好看，抬手拿东西时肩膀有一点紧。这会多大程度影响你想不想穿它？"
        },
        {
          "id": "body_2",
          "prompt": "衣服看着合适，试了一会儿才觉得领口有点磨。这个感受会多大程度影响你的选择？"
        },
        {
          "id": "body_3",
          "prompt": "一件外套挂着显得肩宽，穿到你身上后肩线刚好撑起来。这个上身效果会多大程度影响你的判断？"
        }
      ]
    },
    {
      "id": "identity",
      "layer": "判断",
      "cn": "个人经验与自我认同",
      "en": "Influence of autobiographical associations and self-congruity",
      "high": {
        "letter": "I",
        "term": "Identity",
        "meaning": "个人联想与自我表达影响较大"
      },
      "low": {
        "letter": "A",
        "term": "Attenuated identity relevance",
        "meaning": "个人联想与自我表达影响较小"
      },
      "questions": [
        {
          "id": "identity_1",
          "prompt": "一件旧外套让你想起一段很珍惜的生活。这个回忆会多大程度影响你还想不想穿它？"
        },
        {
          "id": "identity_2",
          "prompt": "你喜欢一件衣服的样子，穿上却觉得不像自己。这种感觉会多大程度影响你的选择？"
        },
        {
          "id": "identity_3",
          "prompt": "一件新衣服刚好能呈现你最近想尝试的一面。这会多大程度影响你想不想穿它？"
        }
      ]
    },
    {
      "id": "meaning",
      "layer": "判断",
      "cn": "文化知识与象征意义",
      "en": "Influence of cultural and symbolic meaning",
      "high": {
        "letter": "M",
        "term": "Meaning",
        "meaning": "设计来历与含义影响较大"
      },
      "low": {
        "letter": "L",
        "term": "Low symbolic salience",
        "meaning": "设计来历与含义影响较小"
      },
      "questions": [
        {
          "id": "meaning_1",
          "prompt": "你原以为衣服上是普通花纹，后来知道它画的是当地街道。知道出处会多大程度影响你的判断？"
        },
        {
          "id": "meaning_2",
          "prompt": "外套的缝线露在外面。你得知制作者想让人看见每块布怎么拼起来。这个解释会多大程度影响你的看法？"
        },
        {
          "id": "meaning_3",
          "prompt": "你看到一件外套，后来得知它保留了旧工作服的一块布。知道这段来历会多大程度影响你想不想穿它？"
        }
      ]
    },
    {
      "id": "setting",
      "layer": "判断",
      "cn": "场合规范与他人期待",
      "en": "Sensitivity to situational norms and anticipated evaluation",
      "high": {
        "letter": "S",
        "term": "Situational sensitivity",
        "meaning": "场合与他人期待影响较大"
      },
      "low": {
        "letter": "U",
        "term": "Unbound",
        "meaning": "场合与他人期待影响较小"
      },
      "questions": [
        {
          "id": "setting_1",
          "prompt": "你准备穿亮色外套见朋友，地点临时换到气氛正式的餐厅。地点变化会多大程度影响你的选择？"
        },
        {
          "id": "setting_2",
          "prompt": "出门前，你得知会有几位第一次见面的人参加。你预计他们对这身衣服的第一印象，会多大程度影响你的选择？"
        },
        {
          "id": "setting_3",
          "prompt": "你原本打算穿一件很醒目的外套，后来知道当天会拍合照。你是否愿意在照片里显眼，会多大程度影响你的决定？"
        }
      ]
    }
  ],
  "classes": [
    {
      "code": "FBIMS",
      "name": "衣橱全员开会",
      "description": "颜色先吸引你，身体、衣服的来历、今天想表达什么和要见谁，也都有发言权。"
    },
    {
      "code": "FBIMU",
      "name": "手搓本命穿搭",
      "description": "你愿意自己凑出一身看着喜欢、穿着合适、又有故事的搭配。换个地点，通常也想照穿。"
    },
    {
      "code": "FBILS",
      "name": "出门自带试映会",
      "description": "出发前你会试一遍，看看镜子里的造型像不像自己，活动是否自在，穿去现场合不合适。"
    },
    {
      "code": "FBILU",
      "name": "镜子和我双双通过",
      "description": "你看它顺眼，穿起来自在，又觉得这身很像自己。此时衣服有什么背景、准备穿去哪儿，影响较轻。"
    },
    {
      "code": "FBAMS",
      "name": "穿搭现场制片人",
      "description": "你会为一次活动挑出视觉效果合适、行动方便、设计用意也对得上现场的一身。"
    },
    {
      "code": "FBAMU",
      "name": "细节开箱体验官",
      "description": "一道缝线让你想了解做法，上身后肩膀能否活动又会改变决定。这两步比“像不像我”更有分量。"
    },
    {
      "code": "FBALS",
      "name": "通勤友好型选手",
      "description": "一件衣服要看着顺眼，能自在赶路，到场也合适，你才更愿意穿它出门。"
    },
    {
      "code": "FBALU",
      "name": "好看，还能蹲",
      "description": "你会为外形停下来，再用一个真实动作做决定。裤子再顺眼，坐下那一下也很有发言权。"
    },
    {
      "code": "FTIMS",
      "name": "穿搭有言外之意",
      "description": "你会读衣服的外形和含义，也会想它能否在今天的场合表达自己。细小穿感差异较少改变主意。"
    },
    {
      "code": "FTIMU",
      "name": "我的衣服有设定",
      "description": "一个有来历的图案，加上你喜欢的轮廓，就可能把你想表达的那一面穿出来。"
    },
    {
      "code": "FTILS",
      "name": "今日造型有分寸",
      "description": "你想保留自己的样子，也会根据今天见谁调整整套造型。式样和场合一起决定分寸。"
    },
    {
      "code": "FTILU",
      "name": "一眼就是我的款",
      "description": "看到喜欢的颜色和线条，又觉得“这就是我”，你的决定就成形了。"
    },
    {
      "code": "FTAMS",
      "name": "现场视觉有彩蛋",
      "description": "你会留意衣服上的设计线索，以及穿去一个地方时，别人有没有可能读懂它。"
    },
    {
      "code": "FTAMU",
      "name": "细节区课代表",
      "description": "外露缝线、旧布拼接都能吸引你。知道它为什么这么做，甚至可能让你给同一件衣服改票。"
    },
    {
      "code": "FTALS",
      "name": "看局配色玩家",
      "description": "去哪里和穿什么颜色，在你这里经常是同一个决定的两部分。"
    },
    {
      "code": "FTALU",
      "name": "配色夯爆了",
      "description": "两件衣服条件接近时，一处配色或轮廓就能让你选定。背景故事较少让你换票。"
    },
    {
      "code": "NBIMS",
      "name": "穿搭体验群聊",
      "description": "试过才知道好不好穿。你自己的回忆、衣服的故事和当天的场合，也会一起加入讨论。"
    },
    {
      "code": "NBIMU",
      "name": "穿在身上的存档",
      "description": "你会留意穿感，也会记得一件衣服跟自己、跟它原本的来历有什么关系。换个场合影响较小。"
    },
    {
      "code": "NBILS",
      "name": "自在赴约本人",
      "description": "今天要见谁会影响决定，但穿得自在、穿起来像自己，同样是你赴约的条件。"
    },
    {
      "code": "NBILU",
      "name": "活人感常驻衣橱",
      "description": "舒服地坐下、自在地走路，再看是不是自己熟悉的样子，这些比镜头里的细节更打动你。"
    },
    {
      "code": "NBAMS",
      "name": "有故事的出勤搭子",
      "description": "你会为一个场合选择穿着方便、来历也说得通的衣服，它是否符合一贯风格影响较小。"
    },
    {
      "code": "NBAMU",
      "name": "试过也听过",
      "description": "一个有意思的来历能让你重新考虑，真正上身后的感受也能让你再改一次主意。"
    },
    {
      "code": "NBALS",
      "name": "全天候赴约搭子",
      "description": "你会想今天去哪儿、要站多久、得走多少路。衣服能不能陪你过完这一天很重要。"
    },
    {
      "code": "NBALU",
      "name": "身体有一票",
      "description": "站着看还拿不准，走两步、坐一下就有了答案。上身时的感受最容易改变你的决定。"
    },
    {
      "code": "NTIMS",
      "name": "衣橱里的发言稿",
      "description": "衣服带着什么意义、能替你表达什么、现场的人可能怎么理解，都会影响你今天穿哪件。"
    },
    {
      "code": "NTIMU",
      "name": "回忆自带彩蛋",
      "description": "衣服可能因为一段自己的经历留下，也可能因为它本身有一段来历被重新喜欢上。"
    },
    {
      "code": "NTILS",
      "name": "到场依然是我",
      "description": "你会为场合调整表达，也想在调整之后，别人看见的仍是你想呈现的样子。"
    },
    {
      "code": "NTILU",
      "name": "这件很我",
      "description": "想起某段经历，或穿上觉得这就是现在的自己，这一条理由就可能让你选定。"
    },
    {
      "code": "NTAMS",
      "name": "穿搭语境翻译官",
      "description": "你会把衣服的含义放回场合里看。同一个图案，穿去看展和穿去正式聚餐，可能是两种表达。"
    },
    {
      "code": "NTAMU",
      "name": "衣服也有番外篇",
      "description": "外观没变，听完图案出处或旧衣改造的经过，你却可能想把它拿回来再看一次。"
    },
    {
      "code": "NTALS",
      "name": "看局出装",
      "description": "从小聚换到正式活动，你可能换一身。今天的地点、在场的人和预计受到的关注更能左右选择。"
    },
    {
      "code": "NTALU",
      "name": "衣橱自由麦",
      "description": "题目里的五类变化都较少让你改选。你的开放回答可以补上真正影响你决定的那条理由。"
    }
  ],
  "resources": [
    {
      "code": "RKCV",
      "labels": [
        "预算较有余地",
        "选衣知识较熟悉",
        "有较多可求助的联系",
        "意见较常被参考"
      ]
    },
    {
      "code": "RKCQ",
      "labels": [
        "预算较有余地",
        "选衣知识较熟悉",
        "有较多可求助的联系",
        "意见较少被参考"
      ]
    },
    {
      "code": "RKWV",
      "labels": [
        "预算较有余地",
        "选衣知识较熟悉",
        "可求助的联系较少",
        "意见较常被参考"
      ]
    },
    {
      "code": "RKWQ",
      "labels": [
        "预算较有余地",
        "选衣知识较熟悉",
        "可求助的联系较少",
        "意见较少被参考"
      ]
    },
    {
      "code": "RDCV",
      "labels": [
        "预算较有余地",
        "选衣知识较陌生",
        "有较多可求助的联系",
        "意见较常被参考"
      ]
    },
    {
      "code": "RDCQ",
      "labels": [
        "预算较有余地",
        "选衣知识较陌生",
        "有较多可求助的联系",
        "意见较少被参考"
      ]
    },
    {
      "code": "RDWV",
      "labels": [
        "预算较有余地",
        "选衣知识较陌生",
        "可求助的联系较少",
        "意见较常被参考"
      ]
    },
    {
      "code": "RDWQ",
      "labels": [
        "预算较有余地",
        "选衣知识较陌生",
        "可求助的联系较少",
        "意见较少被参考"
      ]
    },
    {
      "code": "PKCV",
      "labels": [
        "预算余地较小",
        "选衣知识较熟悉",
        "有较多可求助的联系",
        "意见较常被参考"
      ]
    },
    {
      "code": "PKCQ",
      "labels": [
        "预算余地较小",
        "选衣知识较熟悉",
        "有较多可求助的联系",
        "意见较少被参考"
      ]
    },
    {
      "code": "PKWV",
      "labels": [
        "预算余地较小",
        "选衣知识较熟悉",
        "可求助的联系较少",
        "意见较常被参考"
      ]
    },
    {
      "code": "PKWQ",
      "labels": [
        "预算余地较小",
        "选衣知识较熟悉",
        "可求助的联系较少",
        "意见较少被参考"
      ]
    },
    {
      "code": "PDCV",
      "labels": [
        "预算余地较小",
        "选衣知识较陌生",
        "有较多可求助的联系",
        "意见较常被参考"
      ]
    },
    {
      "code": "PDCQ",
      "labels": [
        "预算余地较小",
        "选衣知识较陌生",
        "有较多可求助的联系",
        "意见较少被参考"
      ]
    },
    {
      "code": "PDWV",
      "labels": [
        "预算余地较小",
        "选衣知识较陌生",
        "可求助的联系较少",
        "意见较常被参考"
      ]
    },
    {
      "code": "PDWQ",
      "labels": [
        "预算余地较小",
        "选衣知识较陌生",
        "可求助的联系较少",
        "意见较少被参考"
      ]
    }
  ]
};
