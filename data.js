// Course content. To add or change words, edit DAYS.
// w: [tiếng Hàn, nghĩa, mẹo phát âm, câu ví dụ, nghĩa câu ví dụ]
// d: [người nói A/B, tiếng Hàn, nghĩa]
(function (root) {
  const DAYS = [
    { t: 'Chào hỏi', w: [
      ['안녕하세요', 'Xin chào', 'Chữ 녕 đọc rất giống “nhơng”, dùng đúng âm “nh” tiếng Việt. Câu hỏi và câu chào viết giống nhau, chỉ khác là lên giọng ở cuối.', '안녕하세요, 반가워요.', 'Xin chào, rất vui được gặp.'],
      ['네', 'Vâng, dạ', 'Nói ngắn và gọn. Người Hàn trẻ đôi khi nói nghe gần như “đê”, đó vẫn là 네.', '네, 좋아요.', 'Vâng, được ạ.'],
      ['아니요', 'Không (trả lời)', 'Ba nhịp đều nhau: a – ni – yô. Đừng nuốt chữ 니 ở giữa.', '아니요, 괜찮아요.', 'Không, không sao đâu.'],
      ['감사합니다', 'Cảm ơn (lịch sự)', 'Chữ 합 viết có ㅂ (p) nhưng phải đọc là “ham”. Đọc “hap-ni-đa” là lỗi người mới hay gặp nhất.', '정말 감사합니다.', 'Thật sự cảm ơn.'],
      ['고마워요', 'Cảm ơn (thân mật)', 'Chữ 워 là “u” trượt nhanh sang “ơ”, đọc thành một tiếng “uơ”.', '와 줘서 고마워요.', 'Cảm ơn vì đã đến.'],
      ['미안해요', 'Xin lỗi', 'Âm ㅎ ở giữa từ rất nhẹ, nói nhanh nghe gần như “mi-a-nê-yô”.', '늦어서 미안해요.', 'Xin lỗi vì đến muộn.'],
      ['괜찮아요', 'Không sao, ổn mà', 'Chữ 찮 trông khó nhưng ㅎ biến mất và ㄴ nhảy sang chữ sau: “chʰa-na”.', '저는 괜찮아요.', 'Tôi ổn mà.'],
      ['반가워요', 'Rất vui được gặp', 'Bắt đầu bằng ㅂ thật nhẹ và giọng thấp. Nếu mím môi mạnh quá sẽ nghe thành ㅃ.', '만나서 반가워요.', 'Rất vui được gặp bạn.'],
      ['안녕히 가세요', 'Tạm biệt (nói với người đi)', 'Người ở lại nói câu này với người ra về. 히 ở giữa đọc rất nhẹ.', '안녕히 가세요, 또 만나요.', 'Tạm biệt, hẹn gặp lại.'],
      ['잘 자요', 'Ngủ ngon', 'Đọc xong chữ 잘, đầu lưỡi vẫn phải chạm vào lợi trên. Đừng đọc thành “chan” hay “chai”.', '오늘도 잘 자요.', 'Hôm nay cũng ngủ ngon nhé.'],
    ], d: [['A', '안녕하세요!', 'Xin chào!'], ['B', '안녕하세요, 반가워요.', 'Xin chào, rất vui được gặp.'], ['A', '늦어서 미안해요.', 'Xin lỗi vì đến muộn.'], ['B', '아니요, 괜찮아요.', 'Không, không sao đâu.']] },

    { t: 'Giới thiệu bản thân', w: [
      ['저', 'Tôi, em (khiêm nhường)', 'Giọng thấp, hơi nhẹ. Nếu nói cao giọng và bật hơi sẽ thành 처.', '저는 베트남 사람이에요.', 'Tôi là người Việt Nam.'],
      ['이름', 'Tên', 'Chữ 름: r rung nhẹ một cái, miệng cười dẹt để đọc “ư”, rồi khép môi.', '이름이 뭐예요?', 'Tên bạn là gì?'],
      ['사람', 'Người', 'ㄹ giữa hai nguyên âm: đầu lưỡi chạm rất nhanh một cái, không rung dài.', '좋은 사람이에요.', 'Là một người tốt.'],
      ['베트남', 'Việt Nam', 'Chữ 트 giống hệt “th” tiếng Việt cộng “ư”: “thư”.', '베트남에서 왔어요.', 'Tôi đến từ Việt Nam.'],
      ['한국', 'Hàn Quốc', 'Chữ 국 kết thúc giống “guc” nhưng không khép môi như khi đọc “cúc” tiếng Việt.', '한국에 살아요.', 'Tôi sống ở Hàn Quốc.'],
      ['친구', 'Bạn bè', 'Chữ 친 bật hơi mạnh và giọng cao. Đặt tay trước miệng phải thấy có gió.', '제 친구예요.', 'Đây là bạn tôi.'],
      ['남자친구', 'Bạn trai', 'Bốn nhịp: nam – ja – chʰin – gu. ㅈ ở giữa từ rung nhẹ, còn ㅊ bật hơi.', '제 남자친구예요.', 'Đây là bạn trai em.'],
      ['학생', 'Học sinh, sinh viên', 'Chữ 생 đọc căng và mạnh thành 쌩 vì đứng sau ㄱ.', '저는 학생이에요.', 'Tôi là sinh viên.'],
      ['회사', 'Công ty', 'Chữ 회 đọc là “huê”, giống tên Huế không dấu.', '회사에 가요.', 'Tôi đến công ty.'],
      ['뭐예요', 'Là gì vậy?', 'Chữ 뭐 là “muơ”, nói nhanh nghe gần như “mơ”. Lên giọng ở cuối để hỏi.', '이게 뭐예요?', 'Cái này là gì vậy?'],
    ], d: [['A', '이름이 뭐예요?', 'Tên bạn là gì?'], ['B', '저는 란이에요.', 'Tôi là Lan.'], ['A', '한국 사람이에요?', 'Bạn là người Hàn à?'], ['B', '아니요, 베트남 사람이에요.', 'Không, tôi là người Việt Nam.']] },

    { t: 'Ăn uống', w: [
      ['밥', 'Cơm', 'Âm cuối khép môi lại rồi dừng, không bật ra “pờ”. Giống chữ “p” cuối trong “đáp”.', '밥 먹었어요?', 'Bạn ăn cơm chưa?'],
      ['물', 'Nước', 'Cong lưỡi chạm lợi trên để giữ âm “l”. Nếu bỏ mất, người nghe sẽ hiểu thành 무 (củ cải).', '물 주세요.', 'Cho tôi nước.'],
      ['커피', 'Cà phê', 'Cả hai chữ đều bật hơi. 피 là “p” có gió, không phải “phi” tiếng Việt vì răng không chạm môi.', '커피 마셔요.', 'Tôi uống cà phê.'],
      ['빵', 'Bánh mì', 'ㅃ mím môi chặt rồi bật ra căng, không có gió. Nếu nhẹ và thấp giọng sẽ thành 방 (căn phòng).', '빵을 좋아해요.', 'Tôi thích bánh mì.'],
      ['고기', 'Thịt', 'ㄱ đầu tiên nghe như “k” nhẹ, ㄱ thứ hai nghe như “g”. Cùng một chữ cái nhưng đọc khác theo vị trí.', '고기 먹고 싶어요.', 'Tôi muốn ăn thịt.'],
      ['김치', 'Kim chi', 'Chữ 김 giọng thấp, hơi nhẹ. Chữ 치 thì bật hơi mạnh.', '김치가 매워요.', 'Kim chi cay.'],
      ['맛있어요', 'Ngon', 'Không đọc rời từng chữ “mat-it-ơ-yô”. Các âm cuối nhảy sang thành “ma-shi-xxơ-yô”.', '정말 맛있어요!', 'Ngon thật!'],
      ['배고파요', 'Đói bụng', 'Chữ 파 bật hơi, phải thấy gió ra từ hai môi.', '저 배고파요.', 'Em đói rồi.'],
      ['먹어요', 'Ăn', 'ㄱ nhảy sang chữ sau và đọc mềm thành “g”: “mơ-gơ-yô”.', '같이 먹어요.', 'Cùng ăn nhé.'],
      ['주세요', 'Cho tôi, làm ơn đưa', 'Gắn sau tên món đồ là thành câu xin lịch sự. Chữ 주 tròn môi.', '커피 주세요.', 'Cho tôi cà phê.'],
    ], d: [['A', '배고파요?', 'Bạn đói không?'], ['B', '네, 배고파요.', 'Vâng, đói rồi.'], ['A', '고기 먹어요!', 'Mình ăn thịt đi!'], ['B', '좋아요. 물도 주세요.', 'Được đó. Cho tôi cả nước nữa.']] },

    { t: 'Yêu thương', w: [
      ['사랑해요', 'Em yêu anh, anh yêu em', 'Chữ 랑: r chạm nhẹ một cái rồi ngân “ang” qua mũi.', '많이 사랑해요.', 'Yêu nhiều lắm.'],
      ['보고 싶어요', 'Nhớ (muốn gặp)', 'ㅍ nhảy sang chữ sau và bật hơi: “shi-pʰơ-yô”.', '너무 보고 싶어요.', 'Nhớ quá.'],
      ['좋아해요', 'Thích', 'Chữ ㅎ dưới chữ 좋 không đọc: “chô-a-hê-yô”.', '저도 좋아해요.', 'Em cũng thích.'],
      ['행복해요', 'Hạnh phúc', 'Âm ㄱ và ㅎ nhập lại thành ㅋ bật hơi: “bô-kʰê”.', '같이 있어서 행복해요.', 'Ở bên nhau nên em hạnh phúc.'],
      ['예뻐요', 'Xinh, đẹp', 'ㅃ ép chặt môi, bật căng, không có gió.', '오늘 정말 예뻐요.', 'Hôm nay xinh thật.'],
      ['멋있어요', 'Đẹp trai, ngầu', 'Nối âm giống 맛있어요. Chỉ khác chữ đầu là ㅓ, miệng mở hơn và không tròn môi.', '오빠 멋있어요.', 'Anh ngầu quá.'],
      ['같이', 'Cùng nhau', 'Viết ㅌ nhưng đọc thành ㅊ: “ka-chʰi”. Đừng đọc “ka-thi”.', '같이 가요.', 'Cùng đi nhé.'],
      ['마음', 'Tấm lòng, trái tim', 'Hai nhịp tách rõ: ma – ưm. Chữ 음 cười dẹt rồi khép môi.', '제 마음이에요.', 'Đây là tấm lòng của em.'],
      ['손', 'Bàn tay', 'Tròn môi cho ㅗ rồi kết thúc bằng đầu lưỡi chạm lợi. Đừng đọc “ng” ở cuối.', '손 잡아요.', 'Nắm tay nhé.'],
      ['꿈', 'Giấc mơ', 'ㄲ căng cổ họng, không có gió, giọng cao. Gần với “c” trong “cúm”.', '좋은 꿈 꿔요.', 'Mơ đẹp nhé.'],
    ], d: [['A', '뭐 해요?', 'Đang làm gì đó?'], ['B', '오빠 생각해요.', 'Em đang nghĩ đến anh.'], ['A', '저도 보고 싶어요.', 'Anh cũng nhớ em.'], ['B', '많이 사랑해요.', 'Yêu anh nhiều.']] },

    { t: 'Số đếm Hán Hàn', w: [
      ['일', 'Số 1', 'Giữ đầu lưỡi chạm lợi trên ở cuối. Giống “nhất” nên người Việt dễ nhớ nghĩa.', '일 층이에요.', 'Là tầng 1.'],
      ['이', 'Số 2', 'Chỉ một âm “i” dài và rõ. Gốc chữ Hán là “nhị”.', '이 번이에요.', 'Là số 2.'],
      ['삼', 'Số 3', 'Gần giống “xam”, cùng gốc với “tam”. Khép môi ở cuối.', '삼 분 걸려요.', 'Mất 3 phút.'],
      ['사', 'Số 4', 'Gần như “xa”, không cần mạnh. Gốc chữ Hán là “tứ”.', '사 월이에요.', 'Là tháng 4.'],
      ['오', 'Số 5', 'Tròn môi như “ô”. Gốc chữ Hán là “ngũ”.', '오 분만 기다려요.', 'Đợi 5 phút thôi.'],
      ['육', 'Số 6', 'Âm cuối chặn ở cuống lưỡi, môi không khép lại. Gốc chữ Hán là “lục”.', '육 층에 있어요.', 'Ở tầng 6.'],
      ['칠', 'Số 7', 'Bật hơi mạnh ở đầu, giữ lưỡi ở cuối. Gốc chữ Hán là “thất”.', '칠 월은 더워요.', 'Tháng 7 nóng.'],
      ['팔', 'Số 8', 'ㅍ là hai môi bật gió, không phải “ph”. Gốc chữ Hán là “bát”.', '팔 번 버스예요.', 'Là xe buýt số 8.'],
      ['구', 'Số 9', 'ㄱ nhẹ và giọng thấp. Gốc chữ Hán là “cửu”.', '구 월에 만나요.', 'Gặp nhau vào tháng 9.'],
      ['십', 'Số 10', 'Đọc gần “ship” rồi khép môi và dừng. Gốc chữ Hán là “thập”.', '십 분 남았어요.', 'Còn 10 phút.'],
    ], d: [['A', '몇 층이에요?', 'Tầng mấy vậy?'], ['B', '육 층이에요.', 'Tầng 6.'], ['A', '얼마나 걸려요?', 'Mất bao lâu?'], ['B', '십 분 걸려요.', 'Mất 10 phút.']] },

    { t: 'Số đếm thuần Hàn', w: [
      ['하나', 'Một', 'Hai nhịp đều nhau: ha – na.', '하나 주세요.', 'Cho tôi một cái.'],
      ['둘', 'Hai', 'Đầu lưỡi chạm lợi trên ở cuối. Đừng đọc thành “tu” hay “tun”.', '우리 둘이 가요.', 'Hai chúng mình đi.'],
      ['셋', 'Ba', 'Viết ㅅ ở cuối nhưng đọc như “t” rồi dừng: “xêt”.', '하나, 둘, 셋!', 'Một, hai, ba!'],
      ['넷', 'Bốn', 'Giống 셋: âm cuối là “t” dừng lại, không có tiếng “s”.', '모두 넷이에요.', 'Tất cả là bốn.'],
      ['다섯', 'Năm', 'Chữ 섯 miệng mở vừa, không tròn môi, kết thúc bằng “t”.', '다섯 명이에요.', 'Có năm người.'],
      ['여섯', 'Sáu', 'Âm đầu là “yơ”, không phải “yô”.', '여섯 시에 만나요.', 'Gặp lúc 6 giờ.'],
      ['일곱', 'Bảy', 'ㄹ và ㄱ đọc rõ: “il-gôp”, cuối từ khép môi.', '일곱 시예요.', 'Bây giờ là 7 giờ.'],
      ['여덟', 'Tám', 'Âm cuối viết hai chữ ㄼ nhưng chỉ đọc ㄹ: “yơ-đơl”.', '여덟 시에 자요.', 'Tôi ngủ lúc 8 giờ.'],
      ['아홉', 'Chín', 'ㅎ nhẹ, cuối từ khép môi rồi dừng.', '아홉 시에 가요.', 'Tôi đi lúc 9 giờ.'],
      ['열', 'Mười', 'Đọc “yơl”, giữ lưỡi ở cuối.', '열까지 세요.', 'Hãy đếm đến mười.'],
    ], d: [['A', '몇 명이에요?', 'Mấy người vậy?'], ['B', '두 명이에요.', 'Hai người ạ.'], ['A', '커피 하나 주세요.', 'Cho tôi một cà phê.'], ['B', '네, 여기 있어요.', 'Vâng, đây ạ.']] },

    { t: 'Thời gian', w: [
      ['오늘', 'Hôm nay', 'Chữ 늘: cười dẹt đọc “nư” rồi đưa lưỡi lên “l”.', '오늘 뭐 해요?', 'Hôm nay làm gì?'],
      ['내일', 'Ngày mai', 'Hai nhịp: nê – il. Gốc chữ Hán là “lai nhật”.', '내일 만나요.', 'Mai gặp nhé.'],
      ['어제', 'Hôm qua', 'Mở đầu bằng ㅓ: miệng mở, môi thả lỏng. Nếu tròn môi sẽ thành 오.', '어제 잘 잤어요?', 'Hôm qua ngủ ngon không?'],
      ['지금', 'Bây giờ', 'ㄱ ở giữa đọc như “g”: “chi-gưm”.', '지금 가요.', 'Tôi đi bây giờ.'],
      ['아침', 'Buổi sáng, bữa sáng', 'ㅊ bật hơi mạnh, có gió.', '아침 먹었어요?', 'Ăn sáng chưa?'],
      ['점심', 'Buổi trưa, bữa trưa', '심 đọc gần “shim”. Cả hai chữ đều kết thúc bằng môi khép.', '점심 같이 먹어요.', 'Cùng ăn trưa nhé.'],
      ['저녁', 'Buổi tối, bữa tối', 'Chữ 녁 giống “nhơc”, dùng âm “nh” tiếng Việt.', '저녁에 전화해요.', 'Buổi tối gọi nhé.'],
      ['시간', 'Thời gian', '시 đọc gần “shi”. Gốc chữ Hán là “thời gian”.', '시간 있어요?', 'Có thời gian không?'],
      ['몇 시', 'Mấy giờ', 'Âm cuối chữ 몇 là “t” dừng, làm cho 시 đọc căng thành 씨.', '지금 몇 시예요?', 'Bây giờ là mấy giờ?'],
      ['주말', 'Cuối tuần', 'Chữ 말 giữ lưỡi ở cuối. 주 là “chu” trong “chu kỳ”.', '주말에 만나요.', 'Cuối tuần gặp nhé.'],
    ], d: [['A', '지금 몇 시예요?', 'Bây giờ là mấy giờ?'], ['B', '일곱 시예요.', '7 giờ rồi.'], ['A', '내일 시간 있어요?', 'Mai có thời gian không?'], ['B', '네, 저녁에 만나요.', 'Có, buổi tối gặp nhé.']] },

    { t: 'Gia đình', w: [
      ['가족', 'Gia đình', 'ㅈ ở giữa đọc mềm “j”. Cuối từ chặn ở cuống lưỡi, môi không khép.', '가족이 보고 싶어요.', 'Nhớ gia đình.'],
      ['어머니', 'Mẹ', 'ㅓ xuất hiện hai lần: miệng mở, môi không tròn.', '어머니, 안녕하세요.', 'Con chào mẹ ạ.'],
      ['아버지', 'Bố', 'ㅂ ở giữa từ đọc như “b” tiếng Việt.', '아버지는 회사에 가요.', 'Bố đi làm ở công ty.'],
      ['오빠', 'Anh (con gái gọi)', 'ㅃ ngậm môi một chút rồi bật căng. Không có gió và không đọc thành “ba”.', '오빠, 어디예요?', 'Anh ơi, anh ở đâu?'],
      ['언니', 'Chị (con gái gọi)', 'Hai âm ㄴ liền nhau, kéo dài “n” một chút: ơn – ni.', '언니가 예뻐요.', 'Chị xinh quá.'],
      ['동생', 'Em', 'Chữ 동 ngân “ng” nhưng không khép môi như “đông” tiếng Việt.', '동생이 있어요?', 'Bạn có em không?'],
      ['할머니', 'Bà', 'Chữ 할 giữ lưỡi ở “l” rồi mới sang 머.', '할머니 집에 가요.', 'Tôi đến nhà bà.'],
      ['할아버지', 'Ông', 'ㄹ nhảy sang chữ sau và đọc thành “r” nhẹ: “ha-ra-bơ-ji”.', '할아버지, 건강하세요.', 'Ông mạnh khỏe nhé.'],
      ['집', 'Nhà', 'Giọng thấp, hơi nhẹ. Cuối từ khép môi rồi dừng.', '집에 가고 싶어요.', 'Tôi muốn về nhà.'],
      ['아기', 'Em bé', 'ㄱ giữa hai nguyên âm đọc mềm thành “g”.', '아기가 자요.', 'Em bé đang ngủ.'],
    ], d: [['A', '가족이 몇 명이에요?', 'Gia đình bạn có mấy người?'], ['B', '네 명이에요.', 'Bốn người ạ.'], ['A', '동생이 있어요?', 'Bạn có em không?'], ['B', '네, 동생이 하나 있어요.', 'Có, tôi có một em.']] },

    { t: 'Đi lại', w: [
      ['어디', 'Ở đâu', 'ㄷ ở giữa từ đọc như “đ” tiếng Việt.', '지금 어디예요?', 'Bây giờ đang ở đâu?'],
      ['여기', 'Ở đây', 'Âm đầu là “yơ”, miệng mở. ㄱ đọc như “g”.', '저 여기 있어요.', 'Em ở đây.'],
      ['화장실', 'Nhà vệ sinh', '실 đọc gần “shil”, giữ lưỡi ở cuối.', '화장실이 어디예요?', 'Nhà vệ sinh ở đâu?'],
      ['지하철', 'Tàu điện ngầm', '철 bật hơi mạnh, kết thúc bằng lưỡi chạm lợi.', '지하철 타요.', 'Đi tàu điện ngầm.'],
      ['버스', 'Xe buýt', '스 là “xư” ngắn. Đừng bỏ mất, cũng đừng đọc thành “xu”.', '버스가 안 와요.', 'Xe buýt chưa đến.'],
      ['택시', 'Taxi', 'ㄱ chặn lại làm cho 시 đọc căng thành 씨: “thêc-sshi”.', '택시 타요.', 'Đi taxi đi.'],
      ['공항', 'Sân bay', 'Gốc chữ Hán là “không cảng”. Cả hai chữ ngân “ng”, môi không khép.', '공항에 왔어요.', 'Tôi đến sân bay rồi.'],
      ['왼쪽', 'Bên trái', '왼 đọc “uên”. ㅉ căng, không có gió.', '왼쪽으로 가세요.', 'Hãy đi bên trái.'],
      ['오른쪽', 'Bên phải', 'Chữ 른: r chạm nhẹ, cười dẹt đọc “ưn”.', '오른쪽에 있어요.', 'Ở bên phải.'],
      ['가요', 'Đi', 'ㄱ nhẹ và giọng thấp. Nếu cao và căng sẽ thành 까요.', '집에 가요.', 'Tôi về nhà.'],
    ], d: [['A', '지금 어디예요?', 'Bây giờ đang ở đâu?'], ['B', '공항에 있어요.', 'Em ở sân bay.'], ['A', '택시 타요?', 'Em đi taxi à?'], ['B', '아니요, 지하철 타요.', 'Không, em đi tàu điện ngầm.']] },

    { t: 'Mua sắm', w: [
      ['얼마예요', 'Bao nhiêu tiền?', 'Chữ 얼 giữ lưỡi ở “l” rồi mới sang 마. Lên giọng ở cuối.', '이거 얼마예요?', 'Cái này bao nhiêu?'],
      ['비싸요', 'Đắt', 'ㅆ là “x” căng và mạnh, rít qua kẽ răng.', '너무 비싸요.', 'Đắt quá.'],
      ['싸요', 'Rẻ', 'Giọng cao và căng ngay từ đầu.', '여기가 더 싸요.', 'Ở đây rẻ hơn.'],
      ['돈', 'Tiền', 'ㄷ nhẹ, giọng thấp. Cuối từ lưỡi chạm lợi, không phải “ng”.', '돈이 없어요.', 'Tôi không có tiền.'],
      ['옷', 'Quần áo', 'Viết ㅅ ở cuối nhưng đọc “ôt” rồi dừng.', '이 옷 예뻐요.', 'Bộ đồ này đẹp.'],
      ['신발', 'Giày dép', '신 đọc gần “shin”. 발 giữ lưỡi ở cuối.', '신발이 작아요.', 'Giày bị chật.'],
      ['가방', 'Túi, cặp', 'ㅂ ở giữa từ đọc như “b” tiếng Việt.', '가방 안에 있어요.', 'Ở trong túi.'],
      ['이거', 'Cái này', 'ㄱ đọc như “g”: “i-gơ”. Chỉ tay và nói từ này là mua được đồ.', '이거 주세요.', 'Cho tôi cái này.'],
      ['커요', 'To, lớn', 'ㅋ là “k” có gió. Không phải “kh” tiếng Việt vì không cọ xát trong họng.', '옷이 너무 커요.', 'Áo to quá.'],
      ['작아요', 'Nhỏ', 'ㄱ nhảy sang chữ sau và đọc mềm: “cha-ga-yô”.', '조금 작아요.', 'Hơi nhỏ.'],
    ], d: [['A', '이거 얼마예요?', 'Cái này bao nhiêu?'], ['B', '만 원이에요.', '10.000 won ạ.'], ['A', '조금 비싸요.', 'Hơi đắt.'], ['B', '그럼 구천 원에 가져가세요.', 'Vậy lấy với giá 9.000 won nhé.']] },

    { t: 'Cơ thể và cảm xúc', w: [
      ['아파요', 'Đau, ốm', 'ㅍ bật hơi bằng hai môi. Đừng đọc “a-pha” kiểu tiếng Việt.', '어디가 아파요?', 'Đau ở đâu?'],
      ['피곤해요', 'Mệt', '피 bật hơi, 곤 thì nhẹ. ㅎ đọc rất khẽ.', '오늘 피곤해요.', 'Hôm nay em mệt.'],
      ['졸려요', 'Buồn ngủ', 'Hai chữ ㄹ liền nhau: giữ lưỡi dài một chút, đọc “l”.', '저 너무 졸려요.', 'Em buồn ngủ quá.'],
      ['기뻐요', 'Vui mừng', 'Chữ đầu thấp và nhẹ, chữ 뻐 căng và cao.', '정말 기뻐요.', 'Vui thật sự.'],
      ['슬퍼요', 'Buồn', '슬 cười dẹt đọc “xưl”. 퍼 bật hơi.', '영화가 슬퍼요.', 'Phim buồn.'],
      ['화나요', 'Tức giận', '화 là “hoa” tiếng Việt không dấu, đọc gọn một tiếng.', '아직 화나요?', 'Vẫn còn giận à?'],
      ['병원', 'Bệnh viện', 'Gốc chữ Hán là “bệnh viện”. 병 là “pyơng” một tiếng.', '병원에 가요.', 'Đi bệnh viện đi.'],
      ['약', 'Thuốc', 'Một tiếng “yac” ngắn, dừng ở cuống lưỡi.', '약 먹었어요?', 'Uống thuốc chưa?'],
      ['머리', 'Đầu, tóc', '머 miệng mở, môi không tròn. ㄹ chạm nhẹ một cái.', '머리가 아파요.', 'Em đau đầu.'],
      ['배', 'Bụng', 'ㅂ nhẹ và giọng thấp. Từ này còn có nghĩa là quả lê và con tàu.', '배가 아파요.', 'Em đau bụng.'],
    ], d: [['A', '어디가 아파요?', 'Đau ở đâu vậy?'], ['B', '머리가 아파요.', 'Em đau đầu.'], ['A', '약 먹었어요?', 'Uống thuốc chưa?'], ['B', '네, 이제 괜찮아요.', 'Rồi, giờ em ổn rồi.']] },

    { t: 'Thời tiết và mùa', w: [
      ['날씨', 'Thời tiết', 'Giữ lưỡi ở “l” rồi bật 씨 thật căng.', '오늘 날씨가 좋아요.', 'Hôm nay thời tiết đẹp.'],
      ['더워요', 'Nóng', '더 miệng mở, môi thả lỏng, sau đó mới tròn môi cho 워.', '오늘 너무 더워요.', 'Hôm nay nóng quá.'],
      ['추워요', 'Lạnh', '추 bật hơi mạnh và giọng cao. Nếu nhẹ sẽ thành 주워요 (nhặt lên).', '밖에 추워요.', 'Bên ngoài lạnh.'],
      ['비', 'Mưa', 'ㅂ nhẹ, giọng thấp. Nếu bật hơi sẽ thành 피 (máu).', '비가 와요.', 'Trời mưa.'],
      ['눈', 'Tuyết, mắt', 'Tròn môi đọc “nun”. Từ này có hai nghĩa: tuyết và mắt.', '눈이 와요.', 'Tuyết rơi.'],
      ['바람', 'Gió', 'ㄹ ở giữa chạm nhẹ một cái. Cuối từ khép môi.', '바람이 많이 불어요.', 'Gió thổi nhiều.'],
      ['봄', 'Mùa xuân', 'Tròn môi rồi khép môi. ㅂ nhẹ, đừng đọc căng.', '봄에 꽃이 예뻐요.', 'Mùa xuân hoa đẹp.'],
      ['여름', 'Mùa hè', 'Hai nhịp: yơ – rưm. 름 cười dẹt, không đọc “rum”.', '여름에 바다에 가요.', 'Mùa hè đi biển.'],
      ['가을', 'Mùa thu', 'Hai nhịp tách rõ: ka – ưl.', '가을이 좋아요.', 'Em thích mùa thu.'],
      ['겨울', 'Mùa đông', 'Đi từ “yơ” miệng mở sang “u” tròn môi: “kyơ-ul”.', '한국 겨울은 추워요.', 'Mùa đông Hàn Quốc lạnh.'],
    ], d: [['A', '오늘 날씨가 어때요?', 'Hôm nay thời tiết thế nào?'], ['B', '비가 와요. 추워요.', 'Trời mưa. Lạnh lắm.'], ['A', '눈을 좋아해요?', 'Em thích tuyết không?'], ['B', '네, 겨울을 좋아해요.', 'Có, em thích mùa đông.']] },

    { t: 'Việc hằng ngày', w: [
      ['일어나요', 'Thức dậy', 'ㄹ nhảy sang thành “r” nhẹ: “i-rơ-na-yô”.', '일곱 시에 일어나요.', 'Tôi dậy lúc 7 giờ.'],
      ['씻어요', 'Tắm rửa', 'Chữ đầu 씨 căng và mạnh, chữ sau 서 nhẹ hơn.', '손을 씻어요.', 'Rửa tay.'],
      ['일해요', 'Làm việc', 'ㅎ rất nhẹ, nói nhanh nghe gần như “i-rê-yô”.', '어디에서 일해요?', 'Bạn làm việc ở đâu?'],
      ['공부해요', 'Học bài', '공 ngân “ng”, môi không khép. ㅂ đọc như “b”.', '한국어를 공부해요.', 'Tôi học tiếng Hàn.'],
      ['봐요', 'Xem, nhìn', '봐 là “poa” đọc gọn một tiếng.', '영화를 봐요.', 'Tôi xem phim.'],
      ['들어요', 'Nghe', '“tư-rơ-yô”: ㄹ nhảy sang thành “r” nhẹ.', '음악을 들어요.', 'Tôi nghe nhạc.'],
      ['말해요', 'Nói', 'Giữ lưỡi ở “l”, ㅎ đọc rất khẽ.', '천천히 말해요.', 'Nói chậm thôi.'],
      ['전화해요', 'Gọi điện', 'Gốc chữ Hán là “điện thoại”. 화 là “hoa” nhẹ.', '밤에 전화해요.', 'Tối gọi nhé.'],
      ['쉬어요', 'Nghỉ ngơi', '쉬 là “shuy”: tròn môi rồi trượt sang “i”.', '집에서 쉬어요.', 'Nghỉ ở nhà nhé.'],
      ['자요', 'Ngủ', 'ㅈ nhẹ và giọng thấp. Nếu bật hơi sẽ thành 차요 (đá).', '지금 자요?', 'Đang ngủ à?'],
    ], d: [['A', '몇 시에 일어나요?', 'Mấy giờ dậy?'], ['B', '여섯 시에 일어나요.', 'Em dậy lúc 6 giờ.'], ['A', '오늘 일해요?', 'Hôm nay có làm việc không?'], ['B', '아니요, 집에서 쉬어요.', 'Không, em nghỉ ở nhà.']] },

    { t: 'Khi chưa hiểu', w: [
      ['몰라요', 'Không biết', 'Hai ㄹ liền nhau: giữ lưỡi rồi thả, đọc “l” rõ.', '저는 잘 몰라요.', 'Tôi không biết rõ.'],
      ['알아요', 'Biết', 'Chỉ có một ㄹ nhảy sang nên đọc “r” nhẹ: “a-ra-yô”. So với 몰라요 để thấy khác nhau.', '네, 알아요.', 'Vâng, tôi biết.'],
      ['다시', 'Lại, một lần nữa', '시 đọc gần “shi”.', '다시 말해 주세요.', 'Xin nói lại.'],
      ['천천히', 'Từ từ, chậm', 'Hai chữ 천 đều bật hơi. ㅎ cuối rất nhẹ.', '천천히 말해 주세요.', 'Xin nói chậm thôi.'],
      ['한국말', 'Tiếng Hàn', 'Chữ 국 đổi thành 궁 vì đứng trước ㅁ: “han-gung-mal”.', '한국말 조금 해요.', 'Tôi nói được một chút tiếng Hàn.'],
      ['어려워요', 'Khó', 'ㅓ, ㅕ, ㅝ liên tiếp: miệng luôn mở, chỉ tròn môi một chút ở 워.', '발음이 어려워요.', 'Phát âm khó.'],
      ['쉬워요', 'Dễ', '“shuy-uơ-yô”. Đừng nhầm với 쉬어요 (nghỉ ngơi).', '이건 쉬워요.', 'Cái này dễ.'],
      ['재미있어요', 'Thú vị, vui', 'ㅆ nhảy sang chữ sau: “i-xxơ”, đọc căng.', '한국어가 재미있어요.', 'Tiếng Hàn thú vị.'],
      ['도와주세요', 'Giúp tôi với', '와 là “oa” đọc gọn một tiếng.', '저 좀 도와주세요.', 'Giúp tôi một chút.'],
      ['할 수 있어요', 'Có thể làm được', '수 đọc căng thành 쑤, còn 있어요 nối thành 이써요.', '저도 할 수 있어요!', 'Em cũng làm được!'],
    ], d: [['A', '한국말 할 수 있어요?', 'Bạn nói được tiếng Hàn không?'], ['B', '네, 조금 할 수 있어요.', 'Vâng, tôi nói được một chút.'], ['A', '어려워요?', 'Có khó không?'], ['B', '어려워요. 천천히 말해 주세요.', 'Khó. Xin nói chậm thôi.']] },
  ];

  // Why a word is not read the way it is written.
  const RULES = {
    link: { n: 'Nối âm', w: 'Chữ sau bắt đầu bằng ㅇ, tức là một chỗ trống không có âm. Âm cuối của chữ trước nhảy sang lấp chỗ trống đó. Giống tiếng Anh “an apple” đọc thành “a-napple”.', ex: '먹어요' },
    nasal: { n: 'Đổi thành âm mũi', w: 'Âm p, t, c chặn hết hơi, nhưng âm đứng cạnh nó (n, m) lại cần hơi đi qua mũi. Đổi đột ngột rất mỏi miệng, nên miệng mở đường mũi sớm hơn: p thành m, t thành n, c thành ng. Chỗ đặt môi và lưỡi vẫn giữ nguyên.', ex: '감사합니다' },
    tense: { n: 'Đọc căng', w: 'Âm cuối chặn hơi lại, hơi bị dồn trong miệng. Khi mở ra cho âm tiếp theo, hơi dồn làm âm đó bật ra căng và mạnh hơn.', ex: '학생' },
    tenseL: { n: 'Đọc căng sau đuôi ㄹ', w: 'Sau đuôi ㄹ chỉ tương lai hoặc khả năng, người Hàn nói 수, 거, 게 căng lên. Đây là thói quen nói, chỉ cần nhớ cả cụm.', ex: '할 수 있어요' },
    asp: { n: 'Nhập với ㅎ thành âm bật hơi', w: 'ㅎ chính là một luồng gió. Khi đứng cạnh ㄱ, ㄷ, ㅂ, ㅈ, gió nhập vào và biến chúng thành ㅋ, ㅌ, ㅍ, ㅊ.', ex: '행복해요' },
    hdrop: { n: 'ㅎ biến mất', w: 'ㅎ ở cuối chữ chỉ là hơi thở rất nhẹ. Gặp nguyên âm ngay sau, hơi thở đó tan mất nên không còn nghe thấy.', ex: '좋아요' },
    final: { n: 'Âm cuối thu gọn', w: 'Ở cuối chữ, người Hàn khép miệng lại và dừng, không bật ra. Vì không bật ra nên nhiều chữ cái nghe giống nhau: ㅅ, ㅈ, ㅊ, ㅌ đều thành “t”. Nếu có hai chữ cái ở cuối thì chỉ đọc một.', ex: '옷' },
    palatal: { n: 'ㅌ, ㄷ gặp 이 thành ㅊ, ㅈ', w: 'Để đọc “i”, lưỡi phải nâng lên vòm miệng. Lưỡi nâng sớm nên “th” trượt thành “chʰ”.', ex: '같이' },
    lateral: { n: 'ㄴ gặp ㄹ thành hai ㄹ', w: 'ㄴ và ㄹ đặt lưỡi cùng một chỗ. Giữ nguyên lưỡi và đọc luôn hai âm “l” thì dễ hơn.', ex: '설날' },
    vowel: { n: 'Nguyên âm đọc gọn', w: 'Sau phụ âm, các nguyên âm ghép như ㅢ, ㅖ, ㅕ khó trượt trọn vẹn nên người Hàn đọc gọn lại.', ex: '시계' },
  };

  // place: where the mouth closes; tone: starting pitch of the word.
  const CONS = {
    ㄱ: { p: 'velar', s: 'Cuống lưỡi chạm ngạc mềm như “c, k”, nhưng thả lỏng và bắt đầu bằng giọng thấp.', v: 'Nằm giữa hai âm có tiếng nên rung nhẹ, nghe như “g”. Phải chặn hơi hẳn rồi mở, không cọ xát như “g” trong “gà”.' },
    ㅋ: { p: 'velar', s: '“k” kèm luồng gió mạnh, giọng cao. Không phải “kh” tiếng Việt vì cổ họng không cọ xát.' },
    ㄲ: { p: 'velar', s: 'Siết cổ họng rồi bật “c” ra, không có gió, giọng cao. Rất gần “c” trong “cá”.' },
    ㄴ: { p: 'alv', s: 'Giống “n” tiếng Việt.', y: 'Đứng trước âm “y” nên đọc giống “nh” tiếng Việt.' },
    ㄷ: { p: 'alv', s: 'Đầu lưỡi như “t” nhưng thả lỏng, giọng thấp.', v: 'Nằm giữa hai âm có tiếng nên nghe gần như “đ”.' },
    ㅌ: { p: 'alv', s: 'Giống hệt “th” tiếng Việt trong “tha”. Đây là âm bạn đã có sẵn.' },
    ㄸ: { p: 'alv', s: 'Siết cổ họng rồi bật “t”, không có gió, giọng cao. Rất gần “t” trong “tá”.' },
    ㄹ: { p: 'alv', s: 'Đầu lưỡi chạm lợi trên đúng một cái rất nhanh. Nằm giữa “r” và “l”.', l: 'Hai ㄹ liền nhau: giữ lưỡi ở lợi trên rồi thả ra, đọc là “l” kéo dài.' },
    ㅁ: { p: 'lip', s: 'Giống “m” tiếng Việt.' },
    ㅂ: { p: 'lip', s: 'Khép môi nhẹ như “p”, thả lỏng, giọng thấp. Không hút hơi vào như “b” tiếng Việt.', v: 'Nằm giữa hai âm có tiếng nên nghe gần như “b”.' },
    ㅍ: { p: 'lip', s: 'Khép hai môi rồi thổi gió ra mạnh, giọng cao. Không phải “ph” vì răng không chạm môi.' },
    ㅃ: { p: 'lip', s: 'Mím môi chặt rồi bật ra căng, không có gió, giọng cao.' },
    ㅅ: { p: 'teeth', s: 'Giống “x” trong “xa” nhưng nhẹ hơn.', i: 'Đứng trước âm “i, y” nên lưỡi nâng lên, đọc gần như “sh” tiếng Anh.' },
    ㅆ: { p: 'teeth', s: '“x” mạnh và căng, giọng cao.', i: '“sh” mạnh và căng, giọng cao.' },
    ㅇ: { p: 'glot', s: 'Vòng tròn ở đầu chữ là chỗ trống, không có âm. Đọc thẳng nguyên âm.' },
    ㅈ: { p: 'pal', s: 'Gần “ch” miền Bắc nhưng thả lỏng, giọng thấp.', v: 'Nằm giữa hai âm có tiếng nên rung nhẹ, nghe như “j” tiếng Anh.' },
    ㅊ: { p: 'pal', s: '“ch” kèm luồng gió mạnh, giọng cao.' },
    ㅉ: { p: 'pal', s: 'Siết cổ họng rồi bật “ch” ra, không có gió, giọng cao. Rất gần “ch” trong “chá”.' },
    ㅎ: { p: 'glot', s: 'Giống “h” tiếng Việt. Ở giữa từ thì đọc rất nhẹ.' },
  };
  const VOWELS = {
    ㅏ: 'Giống “a”, miệng mở rộng.', ㅑ: '“i” trượt nhanh sang “a”, đọc một tiếng “ya”.',
    ㅓ: 'Nằm giữa “ơ” và “o”: mở miệng như “o” nhưng môi không tròn. Âm này tiếng Việt không có.', ㅕ: '“i” trượt nhanh sang ㅓ, đọc một tiếng “yơ”.',
    ㅗ: 'Giống “ô”, môi tròn và đưa ra trước.', ㅛ: '“i” trượt nhanh sang “ô”, đọc một tiếng “yô”.',
    ㅜ: 'Giống “u”, môi tròn và chụm lại.', ㅠ: '“i” trượt nhanh sang “u”, đọc một tiếng “yu”.',
    ㅡ: 'Giống “ư”, môi kéo ngang như đang cười.', ㅣ: 'Giống “i”.',
    ㅐ: 'Nằm giữa “e” và “ê”. Ngày nay đọc giống hệt ㅔ.', ㅔ: 'Nằm giữa “e” và “ê”. Ngày nay đọc giống hệt ㅐ.',
    ㅒ: '“i” trượt nhanh sang “ê”, đọc giống ㅖ.', ㅖ: '“i” trượt nhanh sang “ê”.',
    ㅘ: 'ㅗ cộng ㅏ, giống “oa” trong “hoa”.', ㅝ: 'ㅜ cộng ㅓ, đọc nhanh một tiếng “uơ”.',
    ㅙ: 'Đọc như “uê”. Ngày nay ㅙ, ㅚ, ㅞ giống nhau.', ㅚ: 'Đọc như “uê” trong “Huế”. Ngày nay ㅙ, ㅚ, ㅞ giống nhau.', ㅞ: 'Đọc như “uê”. Ngày nay ㅙ, ㅚ, ㅞ giống nhau.',
    ㅟ: 'Giống “uy” trong “huy”.', ㅢ: '“ư” trượt nhanh sang “i”.',
  };
  const CODAS = {
    ㄱ: 'Cuống lưỡi chặn lại như “c” cuối trong “các”, dừng hẳn, không bật ra.',
    ㄴ: 'Đầu lưỡi chạm lợi trên như “n” trong “an”. Người miền Nam chú ý đừng đọc thành “ng”.',
    ㄷ: 'Đầu lưỡi chặn lại như “t” trong “át”, dừng hẳn. Người miền Nam chú ý đừng đọc thành “c”.',
    ㄹ: 'Đầu lưỡi chạm lợi trên và giữ ở đó như “l”. Tiếng Việt không có âm cuối này nên rất hay bị bỏ mất.',
    ㅁ: 'Khép môi, ngân qua mũi như “m” trong “am”.', ㅂ: 'Khép môi và dừng như “p” trong “áp”, không bật ra.',
    ㅇ: 'Ngân qua mũi như “ng” trong “ang”.',
  };
  const ROUND = 'Cẩn thận: tiếng Việt đọc “ông, ung, ốc, úc” thì môi khép lại ở cuối. Tiếng Hàn thì môi vẫn để mở.';

  // Minimal pairs for the listening test.
  const PAIRS = [
    { g: 'hoi', o: [['불', 'lửa'], ['풀', 'cỏ'], ['뿔', 'sừng']] }, { g: 'hoi', o: [['방', 'căn phòng'], ['빵', 'bánh mì']] },
    { g: 'hoi', o: [['달', 'mặt trăng'], ['탈', 'mặt nạ'], ['딸', 'con gái']] }, { g: 'hoi', o: [['자요', 'ngủ'], ['차요', 'đá'], ['짜요', 'mặn']] },
    { g: 'hoi', o: [['굴', 'con hàu'], ['꿀', 'mật ong']] }, { g: 'hoi', o: [['비', 'mưa'], ['피', 'máu']] },
    { g: 'hoi', o: [['사요', 'mua'], ['싸요', 'rẻ']] }, { g: 'hoi', o: [['기', 'khí lực'], ['키', 'chiều cao'], ['끼', 'bữa ăn']] },
    { g: 'hoi', o: [['도끼', 'cái rìu'], ['토끼', 'con thỏ']] }, { g: 'hoi', o: [['고리', 'cái móc'], ['꼬리', 'cái đuôi']] },
    { g: 'vow', o: [['거기', 'chỗ đó'], ['고기', 'thịt']] }, { g: 'vow', o: [['커피', 'cà phê'], ['코피', 'máu mũi']] },
    { g: 'vow', o: [['서리', 'sương giá'], ['소리', 'âm thanh']] }, { g: 'vow', o: [['그림', 'bức tranh'], ['구름', 'đám mây']] },
    { g: 'vow', o: [['은', 'bạc'], ['운', 'vận may']] }, { g: 'vow', o: [['어이', 'này ơi'], ['오이', 'dưa chuột']] },
    { g: 'vow', o: [['벌', 'con ong'], ['볼', 'cái má']] }, { g: 'vow', o: [['글', 'bài viết'], ['굴', 'con hàu']] },
    { g: 'fin', o: [['물', 'nước'], ['무', 'củ cải'], ['문', 'cửa']] }, { g: 'fin', o: [['달', 'mặt trăng'], ['단', 'bó'], ['당', 'đường huyết']] },
    { g: 'fin', o: [['산', 'núi'], ['상', 'giải thưởng'], ['삼', 'số ba']] }, { g: 'fin', o: [['밥', 'cơm'], ['박', 'quả bầu'], ['밭', 'cánh đồng']] },
    { g: 'fin', o: [['간', 'gan'], ['강', 'sông'], ['감', 'quả hồng']] }, { g: 'fin', o: [['발', 'bàn chân'], ['밤', 'ban đêm'], ['반', 'một nửa']] },
  ];
  const PAIR_WHY = {
    hoi: 'Nghe giọng ở đầu từ. Giọng thấp và mềm là âm thường. Giọng cao kèm tiếng gió là âm bật hơi. Giọng cao, gọn, không có gió là âm căng.',
    vow: 'Để ý hình dáng môi. Môi tròn cho ㅗ và ㅜ. Môi thả lỏng cho ㅓ. Môi kéo ngang cho ㅡ.',
    fin: 'Nghe cách từ kết thúc. “m, p” khép môi. “n, t, l” đầu lưỡi chạm lợi. “ng, c” ở cuống lưỡi, miệng vẫn mở.',
  };

  const api = { DAYS, RULES, CONS, VOWELS, CODAS, ROUND, PAIRS, PAIR_WHY };
  root.COURSE = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
