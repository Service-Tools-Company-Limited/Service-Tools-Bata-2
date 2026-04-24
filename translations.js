const TRANSLATIONS = {
  en: {
    nav: { about: "About Us", products: "Products", industries: "Industries", support: "Support", contact: "Contact Us", admin: "Admin", logout: "Logout" },
    hero: { badge: "Premium Cutting Tools", title: "Precision Tools for Modern Manufacturing", desc: "Discover our extensive range of high-performance cutting tools engineered for excellence. From end mills to carbide inserts, we deliver quality you can trust.", btnProducts: "▶ Explore Products", btnContact: "Contact Us" },
    about: { title: "About Us", subtitle: "Your trusted partner in precision cutting tools since 2010", p1: "Service Tools is a leading retailer of premium cutting tools, serving manufacturers and machinists worldwide. We specialize in providing high-quality end mills, drill bits, carbide inserts, reamers, and threading taps from top global brands.", p2: "Our commitment to quality and customer satisfaction has made us the preferred choice for precision cutting tools in the region. We combine deep industry expertise with an extensive product range to meet every machining challenge.", stats: { exp: "Years Experience", products: "Products", customers: "Happy Customers", brands: "Partner Brands" } },
    products: { title: "Products", subtitle: "Browse our premium selection of cutting tools", addProduct: "＋ Add Product", all: "All", endmills: "End Mills", drillbits: "Drill Bits", inserts: "Carbide Inserts", reamers: "Reamers", taps: "Threading Taps", new: "NEW" },
    industries: { title: "Industries", subtitle: "Serving diverse manufacturing sectors worldwide",
      items: [
        { icon: "🏭", name: "Automotive", desc: "Precision tools for engine components, transmission parts, and body manufacturing." },
        { icon: "✈️", name: "Aerospace", desc: "High-performance cutting tools for titanium, inconel, and composite materials." },
        { icon: "⚕️", name: "Medical", desc: "Ultra-precision tools for surgical instruments and medical implant manufacturing." },
        { icon: "🔧", name: "General Engineering", desc: "Versatile cutting solutions for all general machining applications." },
        { icon: "⚡", name: "Energy", desc: "Durable tools for power generation equipment and pipeline manufacturing." },
        { icon: "🖥️", name: "Electronics", desc: "Micro-precision tools for circuit boards and electronic component machining." }
      ]
    },
    support: { title: "Support", subtitle: "We're here to help you succeed",
      items: [
        { icon: "📞", name: "Technical Support", desc: "Expert guidance on tool selection and machining parameters." },
        { icon: "📖", name: "Product Catalogs", desc: "Download comprehensive catalogs with full specifications." },
        { icon: "🎓", name: "Training", desc: "Online courses on cutting tool technology and best practices." },
        { icon: "🔄", name: "Tool Reconditioning", desc: "Professional regrinding and recoating services." }
      ]
    },
    contact: { title: "Contact Us", subtitle: "Get in touch with our team", form: { name: "Your Name", email: "Email Address", subject: "Subject", message: "Your Message", send: "Send Message" }, info: { address: "Address", addressVal: "123 Industrial Road, Bangkok, Thailand 10400", phone: "Phone", phoneVal: "+66 83 810 8805", email: "Email", emailVal: "info@servicetools.com", hours: "Business Hours", hoursVal: "Mon - Sat: 8:00 AM - 6:00 PM" } },
    admin: { loginTitle: "Admin Login", loginDesc: "Enter credentials to manage products", username: "Username", password: "Password", login: "Sign In", error: "Invalid username or password", panel: "Product Management", prodName: "Product Name", prodCategory: "Category", prodDesc: "Description", prodImage: "Product Image", uploadText: "Click to upload image", addBtn: "Add Product", success: "Product added successfully!" },
    footer: { desc: "Your trusted partner for premium cutting tools and machining solutions.", quickLinks: "Quick Links", contactInfo: "Contact", followUs: "Follow Us", rights: "© 2026 Service Tools. All rights reserved." }
  },
  th: {
    nav: { about: "เกี่ยวกับเรา", products: "สินค้า", industries: "อุตสาหกรรม", support: "สนับสนุน", contact: "ติดต่อเรา", admin: "ผู้ดูแล", logout: "ออกจากระบบ" },
    hero: { badge: "เครื่องมือตัดระดับพรีเมียม", title: "เครื่องมือตัดแม่นยำสำหรับการผลิตสมัยใหม่", desc: "ค้นพบเครื่องมือตัดประสิทธิภาพสูงที่ออกแบบมาเพื่อความเป็นเลิศ ตั้งแต่ดอกกัดไปจนถึงอินเสิร์ทคาร์ไบด์ เรามอบคุณภาพที่คุณวางใจได้", btnProducts: "▶ ดูสินค้า", btnContact: "ติดต่อเรา" },
    about: { title: "เกี่ยวกับเรา", subtitle: "พันธมิตรที่คุณวางใจในเครื่องมือตัดแม่นยำตั้งแต่ปี 2010", p1: "Service Tools เป็นผู้จำหน่ายปลีกชั้นนำด้านเครื่องมือตัดระดับพรีเมียม ให้บริการผู้ผลิตและช่างกลทั่วโลก เราเชี่ยวชาญในการจัดหาดอกกัด ดอกสว่าน อินเสิร์ทคาร์ไบด์ รีมเมอร์ และต๊าปเกลียวคุณภาพสูงจากแบรนด์ชั้นนำระดับโลก", p2: "ความมุ่งมั่นในด้านคุณภาพและความพึงพอใจของลูกค้าทำให้เราเป็นตัวเลือกที่ดีที่สุดสำหรับเครื่องมือตัดแม่นยำในภูมิภาค", stats: { exp: "ปีประสบการณ์", products: "สินค้า", customers: "ลูกค้าที่พอใจ", brands: "แบรนด์พันธมิตร" } },
    products: { title: "สินค้า", subtitle: "เลือกชมเครื่องมือตัดระดับพรีเมียมของเรา", addProduct: "＋ เพิ่มสินค้า", all: "ทั้งหมด", endmills: "ดอกกัด", drillbits: "ดอกสว่าน", inserts: "อินเสิร์ทคาร์ไบด์", reamers: "รีมเมอร์", taps: "ต๊าปเกลียว", new: "ใหม่" },
    industries: { title: "อุตสาหกรรม", subtitle: "ให้บริการภาคการผลิตที่หลากหลายทั่วโลก",
      items: [
        { icon: "🏭", name: "ยานยนต์", desc: "เครื่องมือแม่นยำสำหรับชิ้นส่วนเครื่องยนต์ ระบบส่งกำลัง และการผลิตตัวถัง" },
        { icon: "✈️", name: "อากาศยาน", desc: "เครื่องมือตัดประสิทธิภาพสูงสำหรับไทเทเนียม อินโคเนล และวัสดุคอมโพสิต" },
        { icon: "⚕️", name: "การแพทย์", desc: "เครื่องมือความแม่นยำสูงสำหรับเครื่องมือผ่าตัดและการผลิตอุปกรณ์ทางการแพทย์" },
        { icon: "🔧", name: "วิศวกรรมทั่วไป", desc: "โซลูชันการตัดอเนกประสงค์สำหรับงานกลึงทั่วไป" },
        { icon: "⚡", name: "พลังงาน", desc: "เครื่องมือทนทานสำหรับอุปกรณ์ผลิตพลังงานและการผลิตท่อ" },
        { icon: "🖥️", name: "อิเล็กทรอนิกส์", desc: "เครื่องมือไมโครสำหรับแผงวงจรและการตัดเฉือนชิ้นส่วนอิเล็กทรอนิกส์" }
      ]
    },
    support: { title: "สนับสนุน", subtitle: "เราพร้อมช่วยให้คุณประสบความสำเร็จ",
      items: [
        { icon: "📞", name: "สนับสนุนด้านเทคนิค", desc: "คำแนะนำจากผู้เชี่ยวชาญในการเลือกเครื่องมือและพารามิเตอร์การตัดเฉือน" },
        { icon: "📖", name: "แคตตาล็อกสินค้า", desc: "ดาวน์โหลดแคตตาล็อกฉบับสมบูรณ์พร้อมข้อมูลจำเพาะ" },
        { icon: "🎓", name: "การฝึกอบรม", desc: "หลักสูตรออนไลน์เกี่ยวกับเทคโนโลยีเครื่องมือตัดและแนวปฏิบัติที่ดี" },
        { icon: "🔄", name: "การซ่อมบำรุงเครื่องมือ", desc: "บริการลับคมและเคลือบผิวใหม่อย่างมืออาชีพ" }
      ]
    },
    contact: { title: "ติดต่อเรา", subtitle: "ติดต่อทีมงานของเรา", form: { name: "ชื่อของคุณ", email: "อีเมล", subject: "หัวข้อ", message: "ข้อความ", send: "ส่งข้อความ" }, info: { address: "ที่อยู่", addressVal: "123 ถนนอุตสาหกรรม กรุงเทพฯ ประเทศไทย 10400", phone: "โทรศัพท์", phoneVal: "+66 83 810 8805", email: "อีเมล", emailVal: "info@servicetools.com", hours: "เวลาทำการ", hoursVal: "จันทร์ - เสาร์: 8:00 - 18:00" } },
    admin: { loginTitle: "เข้าสู่ระบบผู้ดูแล", loginDesc: "กรอกข้อมูลเพื่อจัดการสินค้า", username: "ชื่อผู้ใช้", password: "รหัสผ่าน", login: "เข้าสู่ระบบ", error: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง", panel: "จัดการสินค้า", prodName: "ชื่อสินค้า", prodCategory: "หมวดหมู่", prodDesc: "รายละเอียด", prodImage: "รูปสินค้า", uploadText: "คลิกเพื่ออัปโหลดรูปภาพ", addBtn: "เพิ่มสินค้า", success: "เพิ่มสินค้าสำเร็จ!" },
    footer: { desc: "พันธมิตรที่คุณวางใจสำหรับเครื่องมือตัดระดับพรีเมียมและโซลูชันการตัดเฉือน", quickLinks: "ลิงก์ด่วน", contactInfo: "ติดต่อ", followUs: "ติดตามเรา", rights: "© 2026 Service Tools สงวนลิขสิทธิ์" }
  },
  zh: {
    nav: { about: "关于我们", products: "产品", industries: "行业", support: "支持", contact: "联系我们", admin: "管理员", logout: "退出" },
    hero: { badge: "优质切削工具", title: "现代制造业的精密工具", desc: "探索我们精心设计的高性能切削工具系列。从立铣刀到硬质合金刀片，我们提供值得信赖的品质。", btnProducts: "▶ 浏览产品", btnContact: "联系我们" },
    about: { title: "关于我们", subtitle: "自2010年以来，您值得信赖的精密切削工具合作伙伴", p1: "Service Tools是领先的优质切削工具零售商，为全球制造商和机械师提供服务。我们专注于提供来自全球顶级品牌的高品质立铣刀、钻头、硬质合金刀片、铰刀和螺纹丝锥。", p2: "我们对质量和客户满意度的承诺使我们成为该地区精密切削工具的首选。", stats: { exp: "年经验", products: "产品", customers: "满意客户", brands: "合作品牌" } },
    products: { title: "产品", subtitle: "浏览我们的优质切削工具", addProduct: "＋ 添加产品", all: "全部", endmills: "立铣刀", drillbits: "钻头", inserts: "硬质合金刀片", reamers: "铰刀", taps: "螺纹丝锥", new: "新品" },
    industries: { title: "行业", subtitle: "服务全球多元化制造业",
      items: [
        { icon: "🏭", name: "汽车", desc: "用于发动机部件、变速器零件和车身制造的精密工具。" },
        { icon: "✈️", name: "航空航天", desc: "用于钛合金、因科镍合金和复合材料的高性能切削工具。" },
        { icon: "⚕️", name: "医疗", desc: "用于手术器械和医疗植入物制造的超精密工具。" },
        { icon: "🔧", name: "通用工程", desc: "适用于所有通用加工应用的多功能切削解决方案。" },
        { icon: "⚡", name: "能源", desc: "用于发电设备和管道制造的耐用工具。" },
        { icon: "🖥️", name: "电子", desc: "用于电路板和电子元件加工的微精密工具。" }
      ]
    },
    support: { title: "支持", subtitle: "我们随时帮助您取得成功",
      items: [
        { icon: "📞", name: "技术支持", desc: "刀具选择和加工参数的专家指导。" },
        { icon: "📖", name: "产品目录", desc: "下载包含完整规格的综合目录。" },
        { icon: "🎓", name: "培训", desc: "关于切削刀具技术和最佳实践的在线课程。" },
        { icon: "🔄", name: "刀具修复", desc: "专业的重磨和重新涂层服务。" }
      ]
    },
    contact: { title: "联系我们", subtitle: "与我们的团队取得联系", form: { name: "您的姓名", email: "电子邮件", subject: "主题", message: "您的留言", send: "发送消息" }, info: { address: "地址", addressVal: "泰国曼谷工业路123号 10400", phone: "电话", phoneVal: "+66 83 810 8805", email: "电子邮件", emailVal: "info@servicetools.com", hours: "营业时间", hoursVal: "周一至周六: 8:00 - 18:00" } },
    admin: { loginTitle: "管理员登录", loginDesc: "输入凭据以管理产品", username: "用户名", password: "密码", login: "登录", error: "用户名或密码无效", panel: "产品管理", prodName: "产品名称", prodCategory: "类别", prodDesc: "描述", prodImage: "产品图片", uploadText: "点击上传图片", addBtn: "添加产品", success: "产品添加成功！" },
    footer: { desc: "您值得信赖的优质切削工具和加工解决方案合作伙伴。", quickLinks: "快速链接", contactInfo: "联系方式", followUs: "关注我们", rights: "© 2026 Service Tools. 保留所有权利。" }
  },
  ja: {
    nav: { about: "会社概要", products: "製品", industries: "産業", support: "サポート", contact: "お問い合わせ", admin: "管理者", logout: "ログアウト" },
    hero: { badge: "プレミアム切削工具", title: "現代製造業のための精密工具", desc: "卓越性を追求した高性能切削工具をご覧ください。エンドミルから超硬インサートまで、信頼できる品質をお届けします。", btnProducts: "▶ 製品を見る", btnContact: "お問い合わせ" },
    about: { title: "会社概要", subtitle: "2010年以来、精密切削工具の信頼できるパートナー", p1: "Service Toolsは、世界中のメーカーや機械工にサービスを提供するプレミアム切削工具の大手小売業者です。世界トップブランドの高品質エンドミル、ドリルビット、超硬インサート、リーマー、ねじ切りタップの提供を専門としています。", p2: "品質と顧客満足への取り組みにより、当地域における精密切削工具の最良の選択肢となっています。", stats: { exp: "年の経験", products: "製品", customers: "満足した顧客", brands: "パートナーブランド" } },
    products: { title: "製品", subtitle: "プレミアム切削工具をご覧ください", addProduct: "＋ 製品を追加", all: "すべて", endmills: "エンドミル", drillbits: "ドリルビット", inserts: "超硬インサート", reamers: "リーマー", taps: "ねじ切りタップ", new: "新着" },
    industries: { title: "産業", subtitle: "世界中の多様な製造業にサービスを提供",
      items: [
        { icon: "🏭", name: "自動車", desc: "エンジン部品、トランスミッション部品、ボディ製造のための精密工具。" },
        { icon: "✈️", name: "航空宇宙", desc: "チタン、インコネル、複合材料用の高性能切削工具。" },
        { icon: "⚕️", name: "医療", desc: "手術器具や医療インプラント製造のための超精密工具。" },
        { icon: "🔧", name: "一般エンジニアリング", desc: "あらゆる一般的な加工用途に対応する汎用切削ソリューション。" },
        { icon: "⚡", name: "エネルギー", desc: "発電設備やパイプライン製造のための耐久性のある工具。" },
        { icon: "🖥️", name: "エレクトロニクス", desc: "回路基板や電子部品加工のためのマイクロ精密工具。" }
      ]
    },
    support: { title: "サポート", subtitle: "お客様の成功をお手伝いします",
      items: [
        { icon: "📞", name: "テクニカルサポート", desc: "工具選定と加工パラメータに関する専門家のガイダンス。" },
        { icon: "📖", name: "製品カタログ", desc: "完全な仕様を含む総合カタログをダウンロード。" },
        { icon: "🎓", name: "トレーニング", desc: "切削工具技術とベストプラクティスに関するオンラインコース。" },
        { icon: "🔄", name: "工具再研磨", desc: "専門的な再研磨・再コーティングサービス。" }
      ]
    },
    contact: { title: "お問い合わせ", subtitle: "チームにご連絡ください", form: { name: "お名前", email: "メールアドレス", subject: "件名", message: "メッセージ", send: "送信" }, info: { address: "住所", addressVal: "タイ バンコク インダストリアルロード123 10400", phone: "電話", phoneVal: "+66 83 810 8805", email: "メール", emailVal: "info@servicetools.com", hours: "営業時間", hoursVal: "月〜土: 8:00 - 18:00" } },
    admin: { loginTitle: "管理者ログイン", loginDesc: "製品を管理するための資格情報を入力", username: "ユーザー名", password: "パスワード", login: "ログイン", error: "ユーザー名またはパスワードが無効です", panel: "製品管理", prodName: "製品名", prodCategory: "カテゴリ", prodDesc: "説明", prodImage: "製品画像", uploadText: "クリックして画像をアップロード", addBtn: "製品を追加", success: "製品が正常に追加されました！" },
    footer: { desc: "プレミアム切削工具と加工ソリューションの信頼できるパートナー。", quickLinks: "クイックリンク", contactInfo: "連絡先", followUs: "フォロー", rights: "© 2026 Service Tools. 全著作権所有。" }
  }
};
