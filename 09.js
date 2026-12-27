
(()=>{
const sh=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[x[i],x[j]]=[x[j],x[i]]}return x};
const mk=(id,k,r,x)=>{const o=sh([r[1],...r[2]]);return {id,[k]:r[0],a:o,correct:o.indexOf(r[1]),why:r[3],...x}};
const Q=[
["Chiến tranh Crimea (1853–1856) đối đầu giữa Nga và liên quân nào?","Anh, Pháp, Ottoman (cùng Sardinia)",["Pháp và Phổ","Áo và Ý","Anh và Hoa Kỳ"],"Chiến tranh kết thúc bằng Hòa ước Paris năm 1856, hạn chế ảnh hưởng của Nga ở Hắc Hải."],
["Sắc lệnh Nantes (1598) do vị vua nào ban hành để giảm xung đột tôn giáo ở Pháp?","Henri IV",["Louis XIV","François I","Louis XVI"],"Henri IV cho tín đồ Tin Lành quyền tự do tín ngưỡng hạn chế; Louis XIV thu hồi sắc lệnh năm 1685."],
["Hiệp ước Verdun (843) chia Đế quốc Carolingian cho ai?","Ba người cháu của Charlemagne",["Ba người con trai của Napoleon","Các giáo hoàng ở Rome","Các thủ lĩnh Viking"],"Việc chia đế quốc đặt nền cho các vương quốc tiền thân của Pháp và Đức."],
["Thái Bình Thiên Quốc (1850–1864) ở Trung Quốc do ai lãnh đạo?","Hồng Tú Toàn",["Tôn Trung Sơn","Lâm Tắc Từ","Viên Thế Khải"],"Cuộc nổi dậy nông dân quy mô lớn chống triều Thanh, gây thiệt hại nhân mạng rất lớn."],
["Sau cuộc khởi nghĩa Sepoy (1857), chính quyền ở Ấn Độ thay đổi thế nào?","Chính phủ Anh trực tiếp cai trị, Công ty Đông Ấn bị giải thể",["Ấn Độ tuyên bố độc lập","Pháp thay Anh cai trị","Mughal được khôi phục hoàn toàn"],"Năm 1858 Anh chuyển sang cai trị trực tiếp, mở đầu thời kỳ Raj."],
["Hội nghị Potsdam (7–8/1945) chủ yếu bàn về vấn đề gì?","Cách quản lý nước Đức sau chiến tranh",["Thành lập NATO","Ký Hiệp ước Versailles","Mở mặt trận Normandy"],"Anh, Mỹ, Liên Xô thống nhất nguyên tắc chiếm đóng và xử lý nước Đức."],
["Chiến tranh Triều Tiên bùng nổ vào năm nào?","1950",["1945","1953","1962"],"Chiến sự bùng nổ tháng 6/1950; đình chiến ký tháng 7/1953."],
["Khủng hoảng tên lửa Cuba, lúc thế giới gần chiến tranh hạt nhân, diễn ra năm nào?","1962",["1956","1959","1968"],"Tháng 10/1962 Mỹ và Liên Xô đối đầu quanh các tên lửa Liên Xô đặt ở Cuba."],
["Phong trào Cần Vương (1885) được phát động dưới danh nghĩa vị vua nào?","Hàm Nghi",["Đồng Khánh","Thành Thái","Duy Tân"],"Sau cuộc phản công thất bại ở Kinh thành Huế, Tôn Thất Thuyết đưa vua Hàm Nghi ra Tân Sở và ban chiếu Cần Vương."],
["Ai là người khởi xướng phong trào Đông Du đầu thế kỷ XX?","Phan Bội Châu",["Phan Châu Trinh","Nguyễn Thái Học","Lương Văn Can"],"Phan Bội Châu đưa thanh niên sang Nhật học tập, mong cầu viện giành độc lập."],
["Khởi nghĩa Hai Bà Trưng nổ ra vào năm nào?","Năm 40",["Năm 248","Năm 542","Năm 938"],"Năm 248 là khởi nghĩa Bà Triệu, 542 là Lý Bí, 938 là chiến thắng Bạch Đằng của Ngô Quyền."],
["Hồ Quý Ly lập ra nhà Hồ vào năm nào?","1400",["1009","1225","1428"],"Năm 1400 Hồ Quý Ly phế nhà Trần, lập nhà Hồ và tiến hành nhiều cải cách."],
["Chiến thắng Chi Lăng – Xương Giang (1427) là trận quyết định của cuộc khởi nghĩa nào?","Khởi nghĩa Lam Sơn",["Khởi nghĩa Tây Sơn","Khởi nghĩa Hai Bà Trưng","Khởi nghĩa Yên Thế"],"Sau trận này, quân Minh buộc phải xin hòa và rút về nước; Lê Lợi lên ngôi năm 1428."],
["Chiến thắng Ngọc Hồi – Đống Đa của Quang Trung diễn ra năm nào?","1789",["1785","1788","1802"],"Năm 1785 là chiến thắng Rạch Gầm – Xoài Mút trước quân Xiêm; 1789 là đại phá quân Thanh."],
["Sự kiện nào là nguyên nhân trực tiếp châm ngòi Chiến tranh thế giới thứ nhất?","Vụ ám sát Thái tử Franz Ferdinand ở Sarajevo",["Hiệp ước Brest-Litovsk","Cách mạng Tháng Mười Nga","Hội nghị Berlin 1884"],"Vụ ám sát ngày 28/6/1914 dẫn tới chuỗi tối hậu thư và tuyên chiến giữa các liên minh."],
["Hiệp ước Sykes–Picot (1916) là thỏa thuận bí mật của hai nước nào về Trung Đông?","Anh và Pháp",["Đức và Áo-Hung","Nga và Nhật","Mỹ và Anh"],"Hai nước thỏa thuận phân chia vùng ảnh hưởng trên lãnh thổ Ottoman, ảnh hưởng lâu dài tới biên giới khu vực."],
["Tuyên bố Balfour (1917) của Anh đề cập vấn đề gì?","Ủng hộ lập một ngôi nhà dân tộc cho người Do Thái ở Palestine",["Trao độc lập cho Ấn Độ","Chia cắt Ai Cập","Công nhận Ả Rập Xê Út"],"Văn kiện này là một nguồn gốc của các tranh chấp ở Palestine về sau."],
["Cách mạng Tân Hợi (1911) lật đổ triều đại nào ở Trung Quốc?","Triều Thanh",["Triều Minh","Triều Nguyên","Triều Hán"],"Cách mạng chấm dứt chế độ quân chủ hơn 2000 năm; Trung Hoa Dân Quốc thành lập năm 1912."],
["Chiến tranh Peloponnesus (431–404 TCN) là xung đột giữa các khối nào?","Liên minh Delos của Athens và liên minh Peloponnesus của Sparta",["Hy Lạp và Ba Tư","La Mã và Carthage","Macedonia và Thebes"],"Sparta thắng nhưng Hy Lạp suy yếu, tạo cơ hội cho Macedonia trỗi dậy."],
["Hannibal, nổi tiếng với việc vượt dãy Alps, là tướng của thành quốc nào?","Carthage",["Athens","Sparta","Syracuse"],"Ông lãnh đạo Carthage trong Chiến tranh Punic lần thứ hai chống La Mã."],
["Sắc lệnh Milan (313) dưới thời Constantine có ý nghĩa gì?","Công nhận tự do tín ngưỡng, chấm dứt đàn áp Kitô giáo",["Chia đôi Đế quốc La Mã","Dời đô sang Constantinople","Biến Kitô giáo thành quốc giáo duy nhất"],"Kitô giáo trở thành quốc giáo duy nhất muộn hơn, dưới thời Theodosius năm 380."],
["Nhật Bản tấn công Trân Châu Cảng vào thời điểm nào?","7/12/1941",["1/9/1939","22/6/1941","6/8/1945"],"Cuộc tấn công đưa Hoa Kỳ chính thức tham gia Chiến tranh thế giới thứ hai."],
["Hội nghị đầu tiên của Phong trào Không liên kết (1961) họp ở thành phố nào?","Belgrade",["Bandung","Havana","New Delhi"],"Bandung (1955) là hội nghị Á–Phi, được xem là tiền đề của phong trào."],
["Chính sách cải cách – mở cửa của Trung Quốc bắt đầu từ năm nào dưới sự dẫn dắt của Đặng Tiểu Bình?","1978",["1949","1966","1989"],"Hội nghị Trung ương 3 khóa XI (12/1978) mở đầu công cuộc cải cách."],
["ASEAN được thành lập năm nào?","1967",["1955","1975","1995"],"Năm nước sáng lập ở Bangkok: Indonesia, Malaysia, Philippines, Singapore, Thái Lan; Việt Nam gia nhập năm 1995."],
["Hiệp định Paris về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được ký năm nào?","1973",["1954","1968","1975"],"Hiệp định ký ngày 27/1/1973; Hiệp định Genève là năm 1954."]
];
Q.forEach((r,i)=>gameQuestions.push(mk('q'+(67+i),'q',r,{lv:1})));
const PQ=[
["Tôi là hoàng đế Maurya, sau chiến tranh Kalinga tôi theo Phật giáo và cho khắc các sắc chỉ trên đá, trụ. Tôi là ai?","Ashoka",["Chandragupta","Akbar","Harsha"],"Ashoka (thế kỷ III TCN) nổi tiếng với chính sách 'dhamma' và các sắc chỉ."],
["Tôi là Sa hoàng Nga, đi thăm châu Âu, xây Saint Petersburg và hiện đại hóa nước Nga. Tôi là ai?","Piotr I (Peter Đại đế)",["Ivan IV","Nikolai II","Aleksandr II"],"Peter I trị vì từ cuối thế kỷ XVII đến 1725."],
["Tôi lập nước Cộng hòa Thổ Nhĩ Kỳ năm 1923 và tiến hành cải cách thế tục hóa. Tôi là ai?","Mustafa Kemal Atatürk",["Mehmed II","Suleiman","Enver Pasha"],"Atatürk là tổng thống đầu tiên của Cộng hòa Thổ Nhĩ Kỳ."],
["Tôi dẫn dắt phong trào giải phóng nhiều nước Nam Mỹ khỏi Tây Ban Nha, được gọi là 'El Libertador'. Tôi là ai?","Simón Bolívar",["José de San Martín","Fidel Castro","Benito Juárez"],"Bolívar gắn với độc lập của Venezuela, Colombia, Ecuador, Peru, Bolivia."],
["Tôi chỉ huy quân dân nhà Trần ba lần chống Mông–Nguyên và viết 'Hịch tướng sĩ'. Tôi là ai?","Trần Hưng Đạo",["Trần Thủ Độ","Trần Quang Khải","Lý Thường Kiệt"],"Trần Hưng Đạo (Trần Quốc Tuấn) là Quốc công tiết chế."],
["Tôi lên ngôi hoàng đế năm 1788, đại phá quân Thanh năm 1789. Tôi là ai?","Nguyễn Huệ (Quang Trung)",["Nguyễn Nhạc","Nguyễn Ánh","Lê Lợi"],"Nguyễn Huệ là người anh em Tây Sơn, lên ngôi lấy hiệu Quang Trung."],
["Tôi lập ra triều Lý năm 1009 và dời đô về Thăng Long năm 1010. Tôi là ai?","Lý Công Uẩn",["Lý Nam Đế","Lý Thái Tông","Lý Thường Kiệt"],"Chiếu dời đô được ban năm 1010."],
["Tôi sáng lập Đế quốc Achaemenid của Ba Tư và nổi tiếng với chính sách khoan dung. Tôi là ai?","Cyrus Đại đế",["Darius III","Xerxes","Alexander Đại đế"],"Cyrus II chinh phục Babylon năm 539 TCN."],
["Tôi là lãnh đạo giành độc lập cho Ghana năm 1957, quốc gia châu Phi cận Sahara đầu tiên độc lập. Tôi là ai?","Kwame Nkrumah",["Jomo Kenyatta","Julius Nyerere","Patrice Lumumba"],"Nkrumah là Thủ tướng rồi Tổng thống đầu tiên của Ghana."],
["Tôi là nhà lãnh đạo Ai Cập quốc hữu hóa kênh đào Suez năm 1956. Tôi là ai?","Gamal Abdel Nasser",["Anwar Sadat","Hosni Mubarak","Muhammad Ali Pasha"],"Hành động này dẫn tới khủng hoảng Suez."]
];
PQ.forEach((r,i)=>personQuestions.push(mk('p'+(13+i),'clue',r)));
const IQ=[
["Chữ Hangul được vua Sejong cho chế tác vào thế kỷ XV thuộc nước nào?","Triều Tiên",["Nhật Bản","Trung Quốc","Việt Nam"],"Hangul được công bố năm 1443–1446 nhằm giúp dân thường dễ học chữ."],
["Tiền giấy được sử dụng rộng rãi sớm nhất ở triều đại nào của Trung Quốc?","Nhà Tống",["Nhà Hán","Nhà Thanh","Nhà Tần"],"Thương nhân Tứ Xuyên dùng 'giao tử', sau đó nhà Tống phát hành chính thức."],
["Đại số học được phát triển mạnh ở trung tâm học thuật nào thời Abbasid, gắn với al-Khwarizmi?","Baghdad (Bayt al-Hikma)",["Alexandria","Athens","Cordoba thời Visigoth"],"Từ 'algebra' xuất phát từ tác phẩm của al-Khwarizmi."],
["Hệ thống lịch và chữ viết tượng hình tinh vi gắn với nền văn minh nào ở Trung Mỹ?","Maya",["Inca","Viking","Mông Cổ"],"Người Maya có lịch Haab, Tzolkin và sử dụng số 0."],
["Chữ Quốc ngữ ở Việt Nam hình thành chủ yếu vào thế kỷ nào?","Thế kỷ XVII",["Thế kỷ X","Thế kỷ XIV","Thế kỷ XX"],"Giáo sĩ phương Tây, tiêu biểu Alexandre de Rhodes, đóng góp lớn trong việc La-tinh hóa tiếng Việt."],
["Loại thuyền caravel, nâng cao khả năng đi biển xa trong Thời đại Khám phá, gắn với quốc gia nào?","Bồ Đào Nha",["Mông Cổ","Ai Cập","Ba Tư"],"Caravel giúp Bồ Đào Nha thám hiểm bờ biển châu Phi."],
["Chế độ dân chủ trực tiếp, nơi công dân tham gia biểu quyết ở Ecclesia, gắn với đô thị nào?","Athens",["Sparta","Babylon","Thebes"],"Dân chủ Athens phát triển rõ nét từ thế kỷ V TCN."],
["Bộ luật Mười hai bảng (khoảng 450 TCN) là nền tảng của luật pháp thời kỳ nào?","La Mã cổ đại",["Hy Lạp cổ đại","Ai Cập cổ đại","Ba Tư"],"Đây là bộ luật thành văn đầu tiên của La Mã."],
["Vắc-xin phòng bệnh đậu mùa năm 1796 do nhà khoa học nào phát triển?","Edward Jenner",["Louis Pasteur","Alexander Fleming","Robert Koch"],"Jenner dùng mủ đậu bò để tạo miễn dịch."],
["Con đường 'Royal Road' nối các trung tâm của đế quốc từ Sardis đến Susa gắn với đế quốc nào?","Đế quốc Achaemenid (Ba Tư)",["Đế quốc Maurya","Đế quốc Ottoman","Đế quốc Mali"],"Hệ thống trạm dịch giúp truyền tin nhanh trên toàn đế quốc."]
];
IQ.forEach((r,i)=>inventionQuestions.push(mk('i'+(13+i),'q',r)));
const EV=[["Kim tự tháp Khufu",-2560,"khoảng "],["Bộ luật Hammurabi",-1754,"khoảng "],["Trận Marathon",-490],["Alexander Đại đế qua đời",-323],["Tần thống nhất Trung Hoa",-221],["Caesar bị ám sát",-44],["Khởi nghĩa Hai Bà Trưng",40],["Sắc lệnh Milan",313],["Đế quốc Tây La Mã sụp đổ",476],["Hijra: Muhammad di cư đến Medina",622],["Charlemagne đăng quang hoàng đế",800],["Ngô Quyền chiến thắng trên sông Bạch Đằng",938],["Trận Hastings",1066],["Magna Carta",1215],["Chiến thắng Bạch Đằng lần thứ ba của nhà Trần",1288],["Cái chết Đen bùng phát ở châu Âu",1347],["Lê Lợi lên ngôi, lập nhà Lê",1428],["Constantinople thất thủ",1453],["Columbus đến châu Mỹ",1492],["Luther công bố 95 luận đề",1517],["Hạm đội Armada thất bại",1588],["Hòa ước Westphalia",1648],["Tuyên ngôn Độc lập Hoa Kỳ",1776],["Cách mạng Pháp bùng nổ",1789],["Trận Waterloo",1815],["Minh Trị Duy Tân",1868],["Chiến tranh thế giới thứ nhất bùng nổ",1914],["Cách mạng Tháng Mười Nga",1917],["Chiến thắng Điện Biên Phủ",1954],["Bức tường Berlin sụp đổ",1989],["Liên Xô tan rã",1991]];
let s=20261220;const rnd=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lb=e=>`${e[0]} (${e[2]||''}${e[1]<0?-e[1]+' TCN':e[1]})`;
for(let n=0;n<30;n++){let g;do{g=[];while(g.length<4){const e=EV[rnd()*EV.length|0];if(!g.includes(e)&&g.every(x=>Math.abs(x[1]-e[1])>=25))g.push(e)}}while(0);
const early=n%2==0,w=[...g].sort((a,b)=>early?a[1]-b[1]:b[1]-a[1])[0],o=sh(g);
timelineQuestions.push({id:'t'+(13+n),q:early?'Sự kiện nào xảy ra sớm nhất?':'Sự kiện nào xảy ra muộn nhất?',a:o.map(lb),correct:o.indexOf(w),why:`${lb(w)} là mốc ${early?'sớm':'muộn'} nhất trong bốn mốc.`})}
miniGames.forEach(g=>{if(g.id=='quiz')g.desc=g.desc.replace(/\d+ câu/,gameQuestions.length+' câu')});
})();
