// Four weeks, twenty five-minute lessons.
// b: blocks. play = [[Korean, note]], sent/vn = word order with role stickers, grid = table (Hangul cells are playable)
// say: [[Korean, meaning]]   free: [[Korean, Sino-Vietnamese twin]]   trap: [wrong, right, why]
// q: ear = hear and choose, pick = choose, order = build the sentence. The first option in `o` is always the answer.
// role: [A = phone, B = learner, Korean, meaning]
(function (root) {
  // Sticker roles: s = who, o = what is acted on, p = place, t = time, v = verb
  const ROLES = { s: 'Nhân vật', o: 'Đối tượng', p: 'Nơi chốn', t: 'Thời gian', v: 'Động từ' };
  const WEEKS = ['Chữ Hàn và phát âm', 'Trật tự câu', 'Thì và động từ', 'Hội thoại thực tế'];
  const LESSONS = [
    // ---------------- Tuần 1 ----------------
    { t: '6 nguyên âm cơ bản', hook: 'Tiếng Việt đã có sẵn 5 trong 6 nguyên âm này. Hôm nay bạn chỉ phải học một âm mới: ㅓ.',
      b: [{ h: 'Giữ nguyên hình môi từ đầu đến cuối', p: 'Bấm từng ô để nghe. Khi đọc, môi không được di chuyển.', play: [['아', 'a, mở rộng'], ['이', 'i'], ['우', 'u, môi chụm'], ['으', 'ư, môi kéo ngang'], ['오', 'ô, môi tròn'], ['어', 'giữa ơ và o, môi không tròn']] },
        { h: 'Cách tìm ra âm ㅓ', p: 'Đọc “o” trong “to”, giữ nguyên độ mở của miệng, rồi thả lỏng môi cho hết tròn. Âm nghe được chính là ㅓ.', play: [['어', 'môi thả lỏng'], ['오', 'môi tròn']] }],
      say: [['아이', 'Đứa trẻ'], ['오이', 'Dưa chuột'], ['우유', 'Sữa']], free: [['의견', 'ý kiến'], ['동의', 'đồng ý'], ['주의', 'chú ý']],
      trap: ['오머니', '어머니', 'Nếu tròn môi ở chữ đầu, “mẹ” sẽ nghe rất lạ. ㅓ không bao giờ tròn môi.'],
      q: [{ k: 'ear', o: ['어', '오'] }, { k: 'ear', o: ['으', '우'] }, { k: 'pick', q: 'Nguyên âm nào môi không tròn?', o: ['어', '오', '우'] }] },

    { t: '8 phụ âm đầu tiên', hook: 'Phần lớn phụ âm này rất gần tiếng Việt. Có hai âm cần để ý: ㄹ và ㅂ.',
      b: [{ h: 'Nghe 8 phụ âm với “a”', play: [['가', 'k nhẹ'], ['나', 'n'], ['다', 't nhẹ'], ['라', 'r chạm một cái'], ['마', 'm'], ['바', 'p nhẹ'], ['사', 'x nhẹ'], ['아', 'ㅇ không có âm']] },
        { h: 'ㄹ không phải L, cũng không phải R', p: 'Đầu lưỡi chạm lợi trên một cái thật nhanh rồi rời ra. Ở cuối chữ thì lưỡi chạm và giữ lại.', play: [['나라', 'đất nước'], ['달', 'mặt trăng']] },
        { h: 'ㅂ không phải B tiếng Việt', p: 'Âm “b” tiếng Việt rung ngay từ đầu. ㅂ ở đầu từ thì không rung, nghe như “p” rất nhẹ. Chỉ khi nằm giữa từ nó mới gần giống “b”.', play: [['바다', 'đầu từ: p nhẹ'], ['나비', 'giữa từ: gần b']] }],
      say: [['나라', 'Đất nước'], ['바다', 'Biển'], ['나무', 'Cái cây']], free: [['국가', 'quốc gia'], ['도시', 'đô thị'], ['남녀', 'nam nữ']],
      q: [{ k: 'ear', o: ['나라', '나무', '나비'] }, { k: 'ear', o: ['달', '단'] }, { k: 'pick', q: 'ㅇ ở đầu chữ đọc như thế nào?', o: ['Không có âm', 'ng', 'o'] }] },

    { t: 'Ba kiểu hơi: ㅂ ㅍ ㅃ', hook: 'Tiếng Hàn phân biệt nghĩa bằng lượng gió ra khỏi miệng. 불 là lửa, 풀 là cỏ, 뿔 là sừng.',
      b: [{ h: 'Thử với khăn giấy', p: 'Cầm một tờ khăn giấy mỏng trước môi. 바: giấy chỉ rung nhẹ. 파: giấy bay mạnh. 빠: mím chặt rồi bật gọn, giấy gần như đứng yên.', play: [['바', 'ít gió, giọng thấp'], ['파', 'nhiều gió, giọng cao'], ['빠', 'không gió, giọng cao']] },
        { h: 'Hai nhóm còn lại cũng theo quy tắc đó', play: [['가', 'ít gió'], ['카', 'nhiều gió'], ['까', 'không gió'], ['다', 'ít gió'], ['타', 'nhiều gió'], ['따', 'không gió']] },
        { h: 'ㅍ không phải “ph”', p: '“Ph” tiếng Việt là răng chạm môi. ㅍ là hai môi khép lại rồi thổi gió ra. Hãy nhìn gương: răng không được chạm môi.', play: [['불', 'lửa'], ['풀', 'cỏ'], ['뿔', 'sừng']] }],
      say: [['바다', 'Biển'], ['파도', 'Sóng'], ['뽀뽀', 'Nụ hôn'], ['바다에서 파도를 봐요.', 'Tôi ngắm sóng ở biển.']], free: [['보험', 'bảo hiểm'], ['비밀', 'bí mật'], ['방법', 'phương pháp']],
      q: [{ k: 'ear', o: ['파도', '바다', '뽀뽀'] }, { k: 'ear', o: ['불', '풀', '뿔'] }, { k: 'pick', q: 'Âm nào làm tờ giấy bay mạnh nhất?', o: ['파', '바', '빠'] }] },

    { t: 'Nguyên âm ghép và 7 âm cuối', hook: 'Viết thì có rất nhiều âm cuối, nhưng khi đọc chỉ còn 7. Sáu âm trong đó tiếng Việt đã có.',
      b: [{ h: 'Nguyên âm ghép: trượt nhanh thành một tiếng', play: [['와', 'oa trong “hoa”'], ['워', 'uơ'], ['위', 'uy trong “huy”'], ['왜', 'uê'], ['의', 'ưi'], ['야', 'ya']] },
        { h: '7 âm cuối', p: 'Giống tiếng Việt: khép lại rồi dừng, không bật ra. Âm mới duy nhất là “l”.', play: [['악', 'c'], ['안', 'n'], ['앋', 't'], ['알', 'l'], ['암', 'm'], ['압', 'p'], ['앙', 'ng']] },
        { h: 'Nối âm: âm cuối nhảy sang chỗ trống', p: 'Chữ sau bắt đầu bằng ㅇ là một chỗ trống, nên âm cuối phía trước nhảy sang đó.', grid: [['Viết', 'Đọc'], ['한국어', '한구거'], ['음악', '으막'], ['먹어요', '머거요']] }],
      say: [['한국어', 'Tiếng Hàn'], ['음악', 'Âm nhạc'], ['한국어를 배워요.', 'Tôi học tiếng Hàn.']], free: [['음악', 'âm nhạc'], ['문화', 'văn hóa'], ['발음', 'phát âm']],
      trap: ['무 주세요', '물 주세요', 'Bỏ mất âm “l” ở cuối thì 물 (nước) thành 무 (củ cải).'],
      q: [{ k: 'ear', o: ['물', '무', '문'] }, { k: 'pick', q: '한국어 đọc như thế nào?', o: ['한구거', '한국어', '한구어'] }, { k: 'pick', q: 'Chữ 옷 kết thúc bằng âm gì?', o: ['t', 's', 'ng'] }] },

    { t: 'Bỏ thanh điệu: nói câu phẳng', hook: 'Trong tiếng Việt, mỗi tiếng có một thanh. Trong tiếng Hàn, lên hay xuống giọng ở cuối câu cho biết đó là câu hỏi hay câu kể.',
      b: [{ h: 'Cùng một câu, khác ngữ điệu', p: 'Câu kể thì hạ nhẹ ở cuối. Câu hỏi thì lên giọng ở cuối.', play: [['집에 가요.', 'Tôi về nhà.'], ['집에 가요?', 'Về nhà à?'], ['괜찮아요.', 'Tôi ổn.'], ['괜찮아요?', 'Có ổn không?']] },
        { h: 'Cách tập', p: 'Ngân “ừm” đều đều một hơi trước, rồi nói cả câu theo đúng độ cao đó. Đừng thêm sắc, huyền, hỏi, ngã vào từng chữ. Sau khi ghi âm, bạn sẽ thấy đường giọng của mình.' }],
      say: [['집에 가요.', 'Tôi về nhà. (hạ giọng)'], ['집에 가요?', 'Về nhà à? (lên giọng)'], ['저는 한국어를 배워요.', 'Tôi học tiếng Hàn. (hạ giọng)']], free: [['성공', 'thành công'], ['노력', 'nỗ lực'], ['자신', 'tự tin']],
      q: [{ k: 'ear', o: ['집에 가요?', '집에 가요.'] }, { k: 'ear', o: ['방', '빵'] }, { k: 'ear', o: ['커피', '코피'] }] },

    // ---------------- Tuần 2 ----------------
    { t: 'Động từ đứng cuối, tự giới thiệu', hook: 'Tiếng Việt nói “tôi uống cà phê”. Người Hàn nói “tôi cà phê uống”. Động từ luôn chờ ở cuối câu.',
      b: [{ h: 'So sánh trật tự câu', vn: [['Tôi', 's'], ['uống', 'v'], ['cà phê', 'o']], sent: [['저는', 's'], ['커피를', 'o'], ['마셔요', 'v']] },
        { h: 'Từ bổ nghĩa cũng đứng trước', p: 'Tiếng Việt: “người Việt Nam”. Tiếng Hàn: “Việt Nam người”.', play: [['베트남 사람', 'người Việt Nam'], ['한국 음식', 'món ăn Hàn Quốc']] },
        { h: 'Mẫu câu: 저는 … 입니다', p: '입니다 là “là”, đọc “im-ni-đa”, và đứng cuối câu. Nói nhẹ nhàng hằng ngày thì dùng 이에요 hoặc 예요.', vn: [['Tôi', 's'], ['là', 'v'], ['Lan', 'o']], sent: [['저는', 's'], ['란', 'o'], ['입니다', 'v']] }],
      say: [['저는 란입니다.', 'Tôi là Lan. (thay bằng tên bạn)'], ['저는 베트남 사람입니다.', 'Tôi là người Việt Nam.'], ['저는 회사원입니다.', 'Tôi là nhân viên công ty.'], ['베트남에서 왔어요.', 'Tôi đến từ Việt Nam.']], free: [['대학', 'đại học'], ['회원', 'hội viên'], ['국제', 'quốc tế']],
      trap: ['저는 마셔요 커피를.', '저는 커피를 마셔요.', 'Câu đầu dịch từng chữ từ tiếng Việt. Hãy để động từ ở cuối.'],
      q: [{ k: 'order', q: 'Tôi uống cà phê.', a: ['저는', '커피를', '마셔요'] }, { k: 'order', q: 'Tôi là người Việt Nam.', a: ['저는', '베트남', '사람입니다'] }, { k: 'pick', q: 'Trong câu tiếng Hàn, động từ đứng ở đâu?', o: ['Cuối câu', 'Đầu câu', 'Sau chủ ngữ'] }] },

    { t: 'Cái này, cái đó, cái kia', hook: 'Chỉ cần một câu 이거 뭐예요? là bạn hỏi được tên của mọi thứ quanh mình.',
      b: [{ h: 'Ba khoảng cách, giống tiếng Việt', play: [['이거', 'cái này, gần tôi'], ['그거', 'cái đó, gần bạn'], ['저거', 'cái kia, xa cả hai']] },
        { h: 'Mẫu câu: … 이에요 hoặc 예요', p: 'Từ có âm cuối thì thêm 이에요. Từ không có âm cuối thì thêm 예요.', grid: [['Từ', 'Câu'], ['물', '물이에요'], ['책', '책이에요'], ['커피', '커피예요'], ['우유', '우유예요']] },
        { h: '10 từ gần như bạn đã biết', p: 'Các từ này cùng gốc Hán với tiếng Việt. Nghe thử và tìm điểm giống nhau.', play: [['시간', 'thời gian'], ['준비', 'chuẩn bị'], ['안전', 'an toàn'], ['결혼', 'kết hôn'], ['공원', 'công viên'], ['병원', 'bệnh viện'], ['은행', 'ngân hàng'], ['역사', 'lịch sử'], ['동물', 'động vật'], ['잡지', 'tạp chí']] }],
      say: [['이거 뭐예요?', 'Cái này là gì?'], ['그거는 물이에요.', 'Cái đó là nước.'], ['저거는 커피예요.', 'Cái kia là cà phê.']], free: [['시간', 'thời gian'], ['준비', 'chuẩn bị'], ['안전', 'an toàn']],
      trap: ['이거 누구예요?', '이분은 누구예요?', '이거 chỉ dùng cho đồ vật. Với người, hãy nói 이분 (vị này).'],
      q: [{ k: 'pick', q: 'Vật ở gần người nghe thì gọi là gì?', o: ['그거', '이거', '저거'] }, { k: 'pick', q: '책 (sách) cộng với gì?', o: ['이에요', '예요'] }, { k: 'ear', o: ['병원', '공원', '은행'], vi: ['bệnh viện', 'công viên', 'ngân hàng'] }] },

    { t: 'Có và không có', hook: '있어요 là “có”, 없어요 là “không có”. Nghĩa khớp một đổi một, chỉ khác là đứng ở cuối câu.',
      b: [{ h: 'So sánh trật tự câu', vn: [['Tôi', 's'], ['có', 'v'], ['thời gian', 'o']], sent: [['저는', 's'], ['시간이', 'o'], ['있어요', 'v']] },
        { h: 'Đổi 있어요 thành 없어요', p: '없어요 đọc là “ơp-xxơ-yô”. Âm ㅅ nhảy sang chữ sau và đọc căng.', grid: [['Có', 'Không có'], ['시간이 있어요', '시간이 없어요'], ['돈이 있어요', '돈이 없어요'], ['동생이 있어요', '동생이 없어요']] }],
      say: [['시간 있어요?', 'Có thời gian không?'], ['네, 있어요.', 'Vâng, có.'], ['아니요, 없어요.', 'Không, không có.']], free: [['신용', 'tín dụng'], ['문제', 'vấn đề'], ['결과', 'kết quả']],
      trap: ['한국 사람이에요? 없어요.', '한국 사람이에요? 아니요.', '“Không” để trả lời là 아니요. 없어요 chỉ có nghĩa “không có”.'],
      q: [{ k: 'order', q: 'Tôi có thời gian.', a: ['저는', '시간이', '있어요'] }, { k: 'ear', o: ['없어요', '있어요'] }, { k: 'pick', q: '“Bạn là người Hàn à?” “Không.”', o: ['아니요', '없어요'] }] },

    { t: 'Trợ từ: nhãn dán cho từ', hook: 'Tiếng Việt biết ai làm gì nhờ vị trí của từ. Tiếng Hàn dán một cái nhãn nhỏ sau từ để cho biết vai trò.',
      b: [{ h: 'Ba chiếc nhãn', p: 'Nhãn nhân vật: 은/는 và 이/가. Nhãn đối tượng: 을/를.', vn: [['Lan', 's'], ['ăn', 'v'], ['bánh mì', 'o']], sent: [['란은', 's'], ['빵을', 'o'], ['먹어요', 'v']] },
        { h: 'Mỗi nhãn có hai dạng để dễ đọc', grid: [['Nhãn', 'Có âm cuối', 'Không có'], ['Nói về ai', '동생은', '저는'], ['Ai, cái gì', '동생이', '친구가'], ['Đối tượng', '빵을', '커피를']] },
        { h: '은/는 và 이/가 khác nhau thế nào?', p: '은/는 giống “còn về …, thì”. 이/가 chỉ đúng người hoặc vật đó, ví dụ trả lời câu hỏi “ai?”. Người mới nhầm hai loại này vẫn được hiểu, nên đừng quá lo.', play: [['저는 학생이에요.', 'Tôi thì là sinh viên.'], ['제가 할게요.', 'Để tôi làm cho.']] }],
      say: [['저는 빵을 먹어요.', 'Tôi ăn bánh mì.'], ['친구가 커피를 마셔요.', 'Bạn tôi uống cà phê.'], ['동생이 음악을 들어요.', 'Em tôi nghe nhạc.']], free: [['대표', 'đại biểu'], ['목적', 'mục đích'], ['방향', 'phương hướng']],
      trap: ['커피을 마셔요.', '커피를 마셔요.', '커피 không có âm cuối nên dùng 를. Dạng 을 chỉ đi sau âm cuối, ví dụ 빵을.'],
      q: [{ k: 'order', q: 'Bạn tôi uống cà phê.', a: ['친구가', '커피를', '마셔요'] }, { k: 'pick', q: '빵 (bánh mì) là đối tượng được ăn. Dán nhãn nào?', o: ['빵을', '빵를', '빵는'] }, { k: 'pick', q: '를 là nhãn gì?', o: ['Đối tượng', 'Nhân vật', 'Nơi chốn'] }] },

    { t: 'Nhập vai: lần đầu gặp mặt', hook: 'Hôm nay bạn dùng lại mọi thứ của tuần 2 trong một cuộc trò chuyện thật.',
      b: [{ h: 'Hỏi và đáp', grid: [['Hỏi', 'Đáp'], ['이름이 뭐예요?', '저는 란이에요.'], ['어느 나라 사람이에요?', '베트남 사람이에요.'], ['무슨 일 해요?', '저는 회사원이에요.']] }],
      say: [['만나서 반가워요.', 'Rất vui được gặp bạn.'], ['이름이 뭐예요?', 'Tên bạn là gì?'], ['무슨 일 해요?', 'Bạn làm nghề gì?']],
      role: [['A', '안녕하세요. 이름이 뭐예요?', 'Xin chào. Tên bạn là gì?'], ['B', '안녕하세요. 저는 란이에요.', 'Xin chào. Tôi là Lan.'], ['A', '어느 나라 사람이에요?', 'Bạn là người nước nào?'], ['B', '베트남 사람이에요.', 'Tôi là người Việt Nam.'], ['A', '무슨 일 해요?', 'Bạn làm nghề gì?'], ['B', '저는 회사원이에요.', 'Tôi là nhân viên công ty.'], ['A', '만나서 반가워요.', 'Rất vui được gặp bạn.'], ['B', '저도 반가워요.', 'Tôi cũng rất vui.']],
      free: [['사회', 'xã hội'], ['생활', 'sinh hoạt'], ['관심', 'quan tâm']],
      q: [{ k: 'pick', q: '이름이 뭐예요? Bạn trả lời thế nào?', o: ['저는 란이에요.', '네, 있어요.', '괜찮아요.'] }, { k: 'order', q: 'Tôi là sinh viên.', a: ['저는', '학생', '이에요'] }, { k: 'ear', o: ['만나서 반가워요.', '안녕히 가세요.'], vi: ['Rất vui được gặp bạn.', 'Tạm biệt.'] }] },

    // ---------------- Tuần 3 ----------------
    { t: 'Động từ ở hiện tại', hook: 'Trong từ điển, động từ kết thúc bằng 다. Khi nói chuyện, bỏ 다 và thêm 아요 hoặc 어요.',
      b: [{ h: 'Nhìn nguyên âm cuối để chọn', p: 'Nếu là ㅏ hoặc ㅗ thì thêm 아요. Nguyên âm khác thì thêm 어요. Riêng 하다 thành 해요.', grid: [['Nhóm', 'Từ điển', 'Khi nói'], ['ㅏ, ㅗ', '가다', '가요'], ['ㅏ, ㅗ', '보다', '봐요'], ['Khác', '먹다', '먹어요'], ['Khác', '마시다', '마셔요'], ['Khác', '배우다', '배워요'], ['하다', '일하다', '일해요']] },
        { h: 'Vì sao lại rút gọn?', p: '가 + 아요 có hai âm “a” liền nhau nên gộp thành 가요. 보 + 아요 nói nhanh thành 봐요. Đó là cách đỡ mỏi miệng, không phải ngoại lệ cần học thuộc.' },
        { h: 'Một đuôi dùng cho cả hỏi và kể', p: 'Đuôi 요 lịch sự vừa đủ để nói với hầu hết mọi người. Ở trình độ này bạn chỉ cần dùng thật tốt đuôi 요.', play: [['먹어요.', 'Tôi ăn.'], ['먹어요?', 'Bạn ăn không?']] }],
      say: [['저는 매일 일해요.', 'Tôi làm việc mỗi ngày.'], ['친구를 만나요.', 'Tôi gặp bạn.'], ['한국어를 배워요.', 'Tôi học tiếng Hàn.']], free: [['행동', 'hành động'], ['습관', 'tập quán'], ['현재', 'hiện tại']],
      trap: ['먹아요', '먹어요', '먹 có nguyên âm ㅓ, không phải ㅏ hay ㅗ, nên đi với 어요.'],
      q: [{ k: 'pick', q: '보다 (xem) khi nói thành gì?', o: ['봐요', '보어요', '봐다'] }, { k: 'pick', q: '하다 (làm) khi nói thành gì?', o: ['해요', '하어요', '허요'] }, { k: 'order', q: 'Tôi gặp bạn.', a: ['저는', '친구를', '만나요'] }] },

    { t: 'Nơi chốn: 에 và 에서', hook: 'Cả hai đều có thể dịch là “ở”. Hãy hỏi: tôi đến hoặc có mặt ở đó, hay tôi làm gì ở đó?',
      b: [{ h: '에: điểm đến, hoặc chỗ đang ở', vn: [['Tôi', 's'], ['đi', 'v'], ['đến công ty', 'p']], sent: [['저는', 's'], ['회사에', 'p'], ['가요', 'v']] },
        { h: '에서: nơi một hành động diễn ra', vn: [['Tôi', 's'], ['làm việc', 'v'], ['ở công ty', 'p']], sent: [['저는', 's'], ['회사에서', 'p'], ['일해요', 'v']] },
        { h: 'Xem động từ để chọn', grid: [['에', '에서'], ['집에 가요', '집에서 자요'], ['집에 와요', '집에서 먹어요'], ['집에 있어요', '집에서 일해요']] }],
      say: [['회사에 가요.', 'Tôi đi đến công ty.'], ['집에서 쉬어요.', 'Tôi nghỉ ở nhà.'], ['카페에서 친구를 만나요.', 'Tôi gặp bạn ở quán cà phê.']], free: [['공원', 'công viên'], ['기숙사', 'ký túc xá'], ['수도', 'thủ đô']],
      trap: ['집에 밥을 먹어요.', '집에서 밥을 먹어요.', 'Ăn là một hành động, nên nơi ăn phải dùng 에서.'],
      q: [{ k: 'pick', q: 'Tôi làm việc ở công ty: 회사… 일해요', o: ['에서', '에'] }, { k: 'pick', q: 'Tôi đang ở nhà: 집… 있어요', o: ['에', '에서'] }, { k: 'order', q: 'Tôi ăn cơm ở nhà.', a: ['집에서', '밥을', '먹어요'] }] },

    { t: 'Quá khứ', hook: 'Tiếng Việt chỉ cần nói “hôm qua tôi đi”. Tiếng Hàn thì động từ cũng phải đổi theo.',
      b: [{ h: 'Thêm ㅆ어요 vào dạng đã học', p: 'Lấy dạng hiện tại, bỏ 요, thêm ㅆ어요. Nếu nhớ bài 11 thì bạn gần như không phải học thêm gì.', grid: [['Hiện tại', 'Quá khứ'], ['가요', '갔어요'], ['봐요', '봤어요'], ['먹어요', '먹었어요'], ['마셔요', '마셨어요'], ['해요', '했어요']] },
        { h: 'Cách đọc', p: 'ㅆ nhảy sang chỗ trống phía sau: 갔어요 đọc là 가써요. Hãy đọc “xxơ” căng và rõ, vì đó là dấu hiệu duy nhất của quá khứ.', play: [['가요', 'đi'], ['갔어요', 'đã đi'], ['먹어요', 'ăn'], ['먹었어요', 'đã ăn']] }],
      say: [['어제 친구를 만났어요.', 'Hôm qua tôi đã gặp bạn.'], ['밥 먹었어요?', 'Bạn ăn cơm chưa?'], ['영화를 봤어요.', 'Tôi đã xem phim.']], free: [['과거', 'quá khứ'], ['기억', 'ký ức'], ['경험', 'kinh nghiệm']],
      trap: ['어제 회사에 가요.', '어제 회사에 갔어요.', 'Có “hôm qua” rồi vẫn phải đổi động từ sang quá khứ.'],
      q: [{ k: 'ear', o: ['먹었어요', '먹어요'], vi: ['đã ăn', 'ăn'] }, { k: 'pick', q: '마셔요 ở quá khứ là gì?', o: ['마셨어요', '마시었요', '마셔었요'] }, { k: 'order', q: 'Hôm qua tôi đã xem phim.', a: ['어제', '영화를', '봤어요'] }] },

    { t: 'Không làm và không thể làm', hook: '안 là “không” do mình chọn. 못 là “không thể” vì hoàn cảnh. Cả hai đứng ngay trước động từ, giống tiếng Việt.',
      b: [{ h: 'Hai kiểu từ chối', p: '안 가요 nghe như “tôi không muốn đi”. 못 가요 nghe như “tôi muốn nhưng không đi được”. Khi từ chối lời mời, 못 mềm mỏng hơn.', grid: [['Không', 'Không thể'], ['안 가요', '못 가요'], ['안 먹어요', '못 먹어요'], ['안 해요', '못 해요']] },
        { h: '못 đổi âm theo chữ đứng sau', p: 'ㅅ ở cuối chặn hơi lại, nên chữ sau bị căng, đổi sang âm mũi hoặc bật hơi.', grid: [['Viết', 'Đọc'], ['못 가요', '몯 까요'], ['못 먹어요', '몬 머거요'], ['못 해요', '모 태요']] }],
      say: [['오늘은 못 가요.', 'Hôm nay tôi không đi được.'], ['저는 고기를 안 먹어요.', 'Tôi không ăn thịt.'], ['이해 못 했어요. 다시 말해 주세요.', 'Tôi chưa hiểu. Xin nói lại.'], ['이제 이해했어요.', 'Giờ tôi hiểu rồi.']], free: [['위험', 'nguy hiểm'], ['요구', 'yêu cầu'], ['태도', 'thái độ']],
      trap: ['안 공부해요.', '공부 안 해요.', 'Với động từ dạng danh từ + 하다, 안 chen vào giữa, ngay trước 해요.'],
      q: [{ k: 'pick', q: 'Bạn bị ốm nên không đi được. Nói thế nào?', o: ['못 가요', '안 가요'] }, { k: 'pick', q: '못 먹어요 đọc như thế nào?', o: ['몬 머거요', '못 먹어요', '모 머거요'] }, { k: 'order', q: 'Tôi không ăn thịt.', a: ['저는', '고기를', '안', '먹어요'] }] },

    { t: 'Nhập vai: kể chuyện hôm qua', hook: 'Ghép thời gian, nơi chốn và hành động. Mục tiêu là nói liền ba câu không dừng.',
      b: [{ h: 'Công thức một câu kể', vn: [['Hôm qua', 't'], ['tôi gặp', 'v'], ['bạn', 'o'], ['ở quán cà phê', 'p']], sent: [['어제', 't'], ['카페에서', 'p'], ['친구를', 'o'], ['만났어요', 'v']] },
        { h: 'Từ nối giữa các câu', play: [['그리고', 'và'], ['그래서', 'vì vậy'], ['하지만', 'nhưng']] }],
      say: [['어제 카페에서 친구를 만났어요.', 'Hôm qua tôi gặp bạn ở quán cà phê.'], ['그리고 같이 영화를 봤어요.', 'Và chúng tôi cùng xem phim.'], ['정말 재미있었어요.', 'Thật sự rất vui.']],
      role: [['A', '어제 뭐 했어요?', 'Hôm qua bạn làm gì?'], ['B', '친구를 만났어요.', 'Tôi đã gặp bạn.'], ['A', '어디에서 만났어요?', 'Gặp ở đâu?'], ['B', '카페에서 만났어요.', 'Gặp ở quán cà phê.'], ['A', '그리고 뭐 했어요?', 'Rồi làm gì nữa?'], ['B', '같이 영화를 봤어요.', 'Chúng tôi cùng xem phim.'], ['A', '재미있었어요?', 'Có vui không?'], ['B', '네, 정말 재미있었어요.', 'Vâng, thật sự rất vui.']],
      free: [['감동', 'cảm động'], ['특별', 'đặc biệt'], ['참가', 'tham gia']],
      q: [{ k: 'order', q: 'Hôm qua tôi gặp bạn ở quán cà phê.', a: ['어제', '카페에서', '친구를', '만났어요'] }, { k: 'pick', q: '“Nhưng” là từ nào?', o: ['하지만', '그리고', '그래서'] }, { k: 'ear', o: ['어디에서 만났어요?', '어제 뭐 했어요?'], vi: ['Gặp ở đâu?', 'Hôm qua làm gì?'] }] },

    // ---------------- Tuần 4 ----------------
    { t: 'Hai bộ số đếm', hook: 'Giống tiếng Việt có “một, hai” và “nhất, nhị”, tiếng Hàn cũng có số thuần Hàn và số Hán Hàn.',
      b: [{ h: 'Dùng bộ nào?', p: 'Đếm đồ vật, người và giờ thì dùng số thuần Hàn. Tiền, ngày tháng, phút và số tầng thì dùng số Hán Hàn.', grid: [['Thuần Hàn', 'Hán Hàn'], ['한 시 (1 giờ)', '일 분 (1 phút)'], ['두 개 (2 cái)', '이 월 (tháng 2)'], ['세 명 (3 người)', '삼 층 (tầng 3)'], ['네 잔 (4 ly)', '사천 원 (4.000 won)']] },
        { h: 'Nói giờ: trộn cả hai bộ', p: 'Giờ dùng số thuần Hàn, phút dùng số Hán Hàn.', play: [['두 시 삼십 분', '2 giờ 30 phút'], ['일곱 시 십 분', '7 giờ 10 phút']] },
        { h: 'Đứng trước từ đếm thì rút ngắn', grid: [['Đếm số', 'Trước từ đếm'], ['하나', '한'], ['둘', '두'], ['셋', '세'], ['넷', '네']] }],
      say: [['두 시 삼십 분이에요.', 'Bây giờ là 2 giờ 30 phút.'], ['커피 두 잔 주세요.', 'Cho tôi hai ly cà phê.'], ['사천 원이에요.', '4.000 won ạ.']], free: [['남', 'nam'], ['북', 'bắc'], ['중심', 'trung tâm']],
      trap: ['이 시예요.', '두 시예요.', 'Giờ phải dùng số thuần Hàn. 이 là số Hán Hàn nên chỉ dùng cho phút.'],
      q: [{ k: 'pick', q: '3 giờ nói thế nào?', o: ['세 시', '삼 시', '셋 시'] }, { k: 'pick', q: '10 phút nói thế nào?', o: ['십 분', '열 분'] }, { k: 'ear', o: ['두 시', '세 시', '네 시'], vi: ['2 giờ', '3 giờ', '4 giờ'] }] },

    { t: 'Gọi món ở quán', hook: 'Tên món + 주세요. Chỉ một mẫu câu này là đủ để ăn uống ở Hàn Quốc.',
      b: [{ h: 'Ba mẫu câu ở quán', grid: [['Mẫu', 'Ví dụ'], ['Cho tôi …', '커피 주세요'], ['Bỏ … ra giúp', '얼음 빼 주세요'], ['Bao nhiêu tiền', '이거 얼마예요']] },
        { h: 'Thứ tự: món, số lượng, 주세요', vn: [['Cho tôi', 'v'], ['hai ly', 't'], ['cà phê', 'o']], sent: [['커피', 'o'], ['두 잔', 't'], ['주세요', 'v']], label: { t: 'Số lượng' } },
        { h: 'Hỏi thăm bữa ăn', p: 'Cả hai câu đều đúng. Câu đầu dùng với bạn bè, người yêu. Câu sau kính trọng hơn, dùng với người lớn tuổi hoặc cấp trên.', play: [['밥 먹었어요?', 'ăn cơm chưa?'], ['식사하셨어요?', 'đã dùng bữa chưa ạ?']] }],
      say: [['여기요, 주문할게요.', 'Em ơi, cho tôi gọi món.'], ['커피 한 잔 주세요.', 'Cho tôi một ly cà phê.'], ['얼음 빼 주세요.', 'Không đá giúp tôi.'], ['이거 얼마예요?', 'Cái này bao nhiêu tiền?']], free: [['음식', 'ẩm thực'], ['고급', 'cao cấp'], ['확인', 'xác nhận']],
      trap: ['주세요 커피.', '커피 주세요.', '주세요 là động từ nên đứng cuối, dù tiếng Việt nói “cho tôi” trước.'],
      q: [{ k: 'order', q: 'Cho tôi hai ly cà phê.', a: ['커피', '두 잔', '주세요'] }, { k: 'pick', q: 'Bạn không muốn đá. Nói thế nào?', o: ['얼음 빼 주세요', '얼음 주세요', '얼음 있어요'] }, { k: 'ear', o: ['이거 얼마예요?', '이거 뭐예요?'], vi: ['Bao nhiêu tiền?', 'Cái này là gì?'] }] },

    { t: 'Hỏi đường và vị trí', hook: 'Tiếng Việt nói “cạnh ngân hàng”. Tiếng Hàn nói “ngân hàng cạnh”. Từ chỉ vị trí đứng sau.',
      b: [{ h: 'Năm vị trí', play: [['위', 'trên'], ['아래', 'dưới'], ['앞', 'trước'], ['뒤', 'sau'], ['옆', 'bên cạnh']] },
        { h: 'Đảo thứ tự rồi thêm 에 있어요', vn: [['Quán cà phê', 's'], ['ở', 'v'], ['cạnh ngân hàng', 'p']], sent: [['카페는', 's'], ['은행 옆에', 'p'], ['있어요', 'v']] },
        { h: 'Nghe chỉ đường', play: [['오른쪽', 'bên phải'], ['왼쪽', 'bên trái'], ['직진하세요', 'đi thẳng nhé'], ['여기서 내려요', 'xuống ở đây']] }],
      say: [['화장실이 어디예요?', 'Nhà vệ sinh ở đâu?'], ['은행 옆에 있어요.', 'Ở cạnh ngân hàng.'], ['오른쪽으로 가세요.', 'Đi về bên phải nhé.'], ['잠시만요.', 'Chờ một chút, cho tôi đi nhờ.']], free: [['교통', 'giao thông'], ['출발', 'xuất phát'], ['은행', 'ngân hàng']],
      trap: ['앞 은행에 있어요.', '은행 앞에 있어요.', 'Dịch thẳng “trước ngân hàng” sẽ ngược. Nói tên nơi chốn trước, vị trí sau.'],
      q: [{ k: 'order', q: 'Quán cà phê ở cạnh ngân hàng.', a: ['카페는', '은행', '옆에', '있어요'] }, { k: 'ear', o: ['왼쪽', '오른쪽'], vi: ['bên trái', 'bên phải'] }, { k: 'pick', q: '직진하세요 nghĩa là gì?', o: ['Đi thẳng nhé', 'Rẽ trái nhé', 'Dừng lại nhé'] }] },

    { t: 'Tương lai và hẹn gặp', hook: '“Sẽ” trong tiếng Việt đứng trước động từ. Trong tiếng Hàn, “sẽ” gắn vào đuôi động từ: 을 거예요.',
      b: [{ h: 'Cách tạo câu tương lai', p: 'Gốc động từ không có âm cuối thì thêm ㄹ 거예요. Có âm cuối thì thêm 을 거예요. 거 đọc căng thành 꺼.', grid: [['Từ điển', 'Sẽ', 'Đọc'], ['가다', '갈 거예요', '갈 꺼예요'], ['만나다', '만날 거예요', '만날 꺼예요'], ['먹다', '먹을 거예요', '머글 꺼예요'], ['하다', '할 거예요', '할 꺼예요']] },
        { h: 'Ba thì trên một đường thẳng', play: [['어제 만났어요', 'hôm qua đã gặp'], ['지금 만나요', 'bây giờ gặp'], ['내일 만날 거예요', 'ngày mai sẽ gặp']] }],
      say: [['주말에 뭐 할 거예요?', 'Cuối tuần bạn sẽ làm gì?'], ['친구를 만날 거예요.', 'Tôi sẽ gặp bạn.'], ['토요일에 시간 있어요?', 'Thứ bảy có thời gian không?'], ['그럼 두 시에 만나요.', 'Vậy gặp nhau lúc 2 giờ nhé.']], free: [['계획', 'kế hoạch'], ['희망', 'hy vọng'], ['여행', 'lữ hành']],
      trap: ['내일 친구를 만났어요.', '내일 친구를 만날 거예요.', '만났어요 là quá khứ, không đi với “ngày mai” được.'],
      q: [{ k: 'pick', q: '먹다 (ăn) ở tương lai là gì?', o: ['먹을 거예요', '먹 거예요', '먹었을 거예요'] }, { k: 'order', q: 'Ngày mai tôi sẽ gặp bạn.', a: ['내일', '친구를', '만날', '거예요'] }, { k: 'ear', o: ['만날 거예요', '만났어요', '만나요'], vi: ['sẽ gặp', 'đã gặp', 'gặp'] }] },

    { t: 'Bài kiểm tra cuối: một ngày ở Seoul', hook: 'Ba nhiệm vụ: gọi cà phê, hỏi đường, làm quen với một người mới. Hãy thử nói trước khi xem gợi ý.',
      b: [{ h: 'Câu cứu hộ khi không hiểu', play: [['잠시만요.', 'chờ một chút'], ['다시 말해 주세요.', 'xin nói lại'], ['천천히 말해 주세요.', 'xin nói chậm'], ['이해했어요.', 'tôi hiểu rồi']] }],
      say: [['저는 한국어를 조금 할 수 있어요.', 'Tôi nói được một chút tiếng Hàn.'], ['다시 말해 주세요.', 'Xin nói lại.']],
      role: [['A', '어서 오세요. 주문하시겠어요?', 'Nhiệm vụ 1. Mời vào. Quý khách gọi gì ạ?'], ['B', '커피 한 잔 주세요.', 'Cho tôi một ly cà phê.'], ['A', '사천 원입니다.', '4.000 won ạ.'], ['B', '여기 있어요.', 'Đây ạ.'], ['B', '화장실이 어디예요?', 'Nhiệm vụ 2. Hỏi nhà vệ sinh ở đâu.'], ['A', '오른쪽으로 가세요. 문 옆에 있어요.', 'Đi về bên phải. Ở cạnh cửa.'], ['B', '감사합니다.', 'Cảm ơn.'], ['A', '안녕하세요. 어느 나라 사람이에요?', 'Nhiệm vụ 3. Xin chào. Bạn là người nước nào?'], ['B', '저는 베트남 사람이에요.', 'Tôi là người Việt Nam.'], ['A', '한국어를 정말 잘해요!', 'Bạn nói tiếng Hàn giỏi thật!'], ['B', '감사합니다. 만나서 반가워요.', 'Cảm ơn. Rất vui được gặp bạn.']],
      free: [['졸업', 'tốt nghiệp'], ['완성', 'hoàn thành'], ['세계', 'thế giới']],
      q: [{ k: 'ear', o: ['파도', '바다', '뽀뽀'], vi: ['sóng', 'biển', 'nụ hôn'] }, { k: 'order', q: 'Hôm qua tôi ăn cơm ở nhà.', a: ['어제', '집에서', '밥을', '먹었어요'] }, { k: 'pick', q: '2 giờ 10 phút', o: ['두 시 십 분', '이 시 십 분', '두 시 열 분'] }, { k: 'pick', q: 'Muốn đi nhưng không đi được', o: ['못 가요', '안 가요', '없어요'] }, { k: 'order', q: 'Ngày mai tôi sẽ xem phim.', a: ['내일', '영화를', '볼', '거예요'] }, { k: 'ear', o: ['은행 앞에 있어요.', '은행 옆에 있어요.'], vi: ['Ở trước ngân hàng.', 'Ở cạnh ngân hàng.'] }] },
  ];
  const api = { ROLES, WEEKS, LESSONS };
  root.LESSONS = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
