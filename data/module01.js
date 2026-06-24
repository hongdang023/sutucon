export const module01Data = {
  id: "module01",
  title: "Tạo Website",
  units: [
    {
      id: "unit1",
      title: "Unit 1: Giới thiệu về AI và Tạo website cá nhân",
      concepts: [
        {
          id: "gemini",
          title: "Google Gemini",
          description: "Tìm hiểu về người bạn trợ lý AI siêu năng lực.",
          questions: [
            {
              context: "Simba muốn nhờ Google Gemini làm hộ bài tập làm văn kể về một chú sư tử dũng cảm.",
              prompt: "Theo bạn, Google Gemini thực chất là gì?",
              options: [
                "Một chú robot thật đang ngồi gõ máy tính ở trụ sở Google.",
                "Một phần mềm tìm kiếm thông tin giống y hệt Google Search.",
                "Một trợ lý trí tuệ nhân tạo (AI) có khả năng hiểu, xử lý và tạo ra ngôn ngữ giống con người.",
                "Một trò chơi điện tử mô phỏng sư tử Simba."
              ],
              correctIndex: 2,
              hints: [
                "Simba gõ chữ và nhận lại câu trả lời rất tự nhiên chứ không phải các đường link.",
                "Gemini được huấn luyện trên một lượng dữ liệu khổng lồ để 'bắt chước' cách con người nói chuyện.",
                "Nó là một Trí tuệ nhân tạo (AI) hoạt động như một trợ lý ảo."
              ],
              explanation: "Google Gemini là mô hình AI được Google phát triển, có thể trò chuyện, dịch thuật, lập trình và sáng tạo nội dung một cách tự nhiên như người thật!"
            },
            {
              context: "Simba gửi một bức ảnh chụp đĩa thịt bò bit tết cho Gemini và hỏi: 'Đây là món gì vậy?'.",
              prompt: "Gemini có thể nhận biết được đĩa thịt bò nhờ vào khả năng nào?",
              options: [
                "Khả năng ngoại cảm của AI.",
                "Tính đa phương thức (Multimodality) - có thể xử lý cả chữ viết, hình ảnh, âm thanh.",
                "Gemini đã lén nhìn qua camera điện thoại của Simba từ trước.",
                "Gemini chỉ đoán bừa dựa trên từ 'món gì'."
              ],
              correctIndex: 1,
              hints: [
                "Gemini không chỉ đọc được chữ mà còn nhìn được ảnh và nghe được âm thanh.",
                "Từ 'multi' nghĩa là nhiều, 'modal' nghĩa là phương thức cảm nhận.",
                "Đó chính là tính 'đa phương thức' (Multimodality) giúp AI hiểu nhiều loại dữ liệu khác nhau."
              ],
              explanation: "Đúng rồi! Gemini là mô hình AI đa phương thức (Multimodal), cho phép nó 'nhìn' hình ảnh, 'nghe' âm thanh và 'đọc' chữ viết để đưa ra câu trả lời chính xác."
            },
            {
              context: "Simba muốn Gemini vẽ một bức tranh Simba đang bay trên đám mây bằng bút chì màu.",
              prompt: "Gemini sẽ xử lý yêu cầu này như thế nào?",
              options: [
                "Gemini tự mình cầm bút chì vẽ trên giấy rồi quét ảnh gửi cho Simba.",
                "Gemini sử dụng mô hình tạo ảnh tích hợp để chuyển đổi mô tả bằng chữ thành các điểm ảnh tương ứng.",
                "Gemini sẽ tìm kiếm một bức ảnh có sẵn trên Google rồi gửi lại.",
                "AI không thể vẽ tranh, nó chỉ biết viết chữ."
              ],
              correctIndex: 1,
              hints: [
                "Hãy nhớ là bức tranh này chưa từng tồn tại trên mạng đâu nhé.",
                "AI sử dụng một bộ não đặc biệt để 'tự tạo ra' các pixel hình ảnh dựa trên lời mô tả của bạn.",
                "Mô hình tạo ảnh (Image Generation) giúp Gemini biến mô tả chữ thành bức tranh hoàn toàn mới."
              ],
              explanation: "Chính xác! Gemini tích hợp mô hình tạo ảnh (như Imagen 3) giúp dịch các mô tả bằng ngôn ngữ của Simba thành các pixel ảnh hoàn chỉnh."
            },
            {
              context: "Simba hỏi Gemini: 'Thủ đô của Việt Nam là gì?'. Gemini trả lời ngay là 'Hà Nội'.",
              prompt: "Tại sao Gemini lại biết câu trả lời này?",
              options: [
                "Gemini tự bay đến Hà Nội để khảo sát thực tế.",
                "Gemini đã được huấn luyện trên kho dữ liệu khổng lồ chứa thông tin địa lý thế giới.",
                "Hà Nội là thủ đô duy nhất trên thế giới nên rất dễ đoán.",
                "Gemini kết nối trực tiếp với não bộ của Simba để lấy câu trả lời."
              ],
              correctIndex: 1,
              hints: [
                "AI cần phải được 'đọc' rất nhiều sách báo, trang web từ trước để tích lũy kiến thức.",
                "Quá trình này gọi là 'huấn luyện' (training) trên dữ liệu lớn.",
                "Nhờ kho dữ liệu huấn luyện khổng lồ mà Gemini biết được các kiến thức phổ thông."
              ],
              explanation: "Chuẩn luôn! Trước khi ra mắt, Gemini đã được 'học' (train) qua hàng tỷ văn bản, sách báo để tích lũy kiến thức toàn diện về thế giới."
            },
            {
              context: "Simba hỏi Gemini về kết quả trận bóng đá diễn ra cách đây... 5 phút.",
              prompt: "Nếu Gemini chưa được cập nhật dữ liệu trực tuyến theo thời gian thực (real-time), chuyện gì có thể xảy ra?",
              options: [
                "Gemini sẽ đoán bừa một đội thắng với độ tự tin 100%.",
                "Gemini sẽ từ chối trả lời hoặc báo lỗi hệ thống.",
                "Gemini có thể trả lời sai hoặc báo rằng nó không có thông tin mới nhất vì bị giới hạn kiến thức (Knowledge Cutoff).",
                "Gemini sẽ tự động quay ngược thời gian để xem trận đấu."
              ],
              correctIndex: 2,
              hints: [
                "Dữ liệu huấn luyện của AI thường có một mốc thời gian giới hạn cuối cùng.",
                "Nếu không có internet thời gian thực, AI không thể biết các sự kiện vừa mới xảy ra.",
                "Đây là giới hạn kiến thức (Knowledge Cutoff) mà các AI thường gặp phải."
              ],
              explanation: "Rất chính xác! Các mô hình AI có một mốc thời gian khóa kiến thức huấn luyện. Nếu không được cấp quyền tra cứu web thời gian thực, nó sẽ không biết các sự kiện vừa xảy ra."
            },
            {
              context: "Simba bảo Gemini: 'Hãy viết cho tớ một bài thơ về quả chuối bằng tiếng Pháp'.",
              prompt: "Điều này chứng minh Gemini có khả năng gì?",
              options: [
                "Gemini có bố mẹ là người Pháp.",
                "Gemini có khả năng dịch thuật và sáng tạo nội dung đa ngôn ngữ vượt trội.",
                "Gemini chỉ copy bài thơ có sẵn trên mạng tiếng Pháp.",
                "Gemini sử dụng Google Dịch ngầm để làm thơ."
              ],
              correctIndex: 1,
              hints: [
                "AI không chỉ dịch từng từ mà nó hiểu cấu trúc ngữ pháp và cách gieo vần của tiếng Pháp.",
                "Nó tự sáng tác ra bài thơ mới chứ không tìm kiếm bài thơ cũ.",
                "Đó chính là khả năng xử lý ngôn ngữ tự nhiên đa quốc gia và sáng tạo nội dung."
              ],
              explanation: "Quá chuẩn! Khả năng xử lý ngôn ngữ tự nhiên (NLP) mạnh mẽ giúp Gemini hiểu và sáng tạo bằng nhiều ngôn ngữ khác nhau mà vẫn giữ được ngữ cảnh."
            },
            {
              context: "Simba hỏi một câu đố mẹo toán học khó. Gemini trả lời rất logic và từng bước một giải thích.",
              prompt: "Quá trình Gemini đưa ra câu trả lời từng bước được gọi là gì?",
              options: [
                "Suy luận (Reasoning).",
                "Đọc thuộc lòng đáp án.",
                "Tìm kiếm nhanh trên Wikipedia.",
                "Bói toán AI."
              ],
              correctIndex: 0,
              hints: [
                "AI không chỉ đưa ra đáp án cuối cùng mà còn chỉ ra các bước logic như con người suy nghĩ.",
                "Từ này bắt đầu bằng chữ 'S' và liên quan đến tư duy logic.",
                "Đó chính là quá trình 'suy luận' (reasoning) của AI."
              ],
              explanation: "Chính xác! Các mô hình Gemini tiên tiến được tối ưu để thực hiện các bước 'suy luận logic' (reasoning), giúp giải quyết các bài toán hoặc câu đố phức tạp."
            },
            {
              context: "Simba hỏi Gemini: 'Ai là người đẹp trai nhất thế giới?'.",
              prompt: "Làm thế nào để Gemini đưa ra câu trả lời khách quan cho những câu hỏi mang tính chủ quan thế này?",
              options: [
                "Gemini sẽ chọn ngay nhà sáng lập Google.",
                "Gemini sẽ chọn Simba vì Simba đang hỏi nó.",
                "Gemini được thiết kế để đưa ra câu trả lời trung lập, giải thích rằng 'đẹp trai' tùy thuộc vào mắt mỗi người.",
                "Gemini sẽ quay số ngẫu nhiên một người trên Trái Đất."
              ],
              correctIndex: 2,
              hints: [
                "AI không có cảm xúc cá nhân hay quan điểm thẩm mỹ riêng.",
                "Nó sẽ cố gắng không thiên vị ai cả.",
                "Câu trả lời của nó sẽ mang tính trung lập và giải thích rõ bản chất chủ quan của vấn đề."
              ],
              explanation: "Rất tốt! Nhờ các bộ lọc an toàn và nguyên tắc đạo đức AI, Gemini sẽ đưa ra câu trả lời trung lập cho các câu hỏi mang tính chủ quan hoặc định kiến cá nhân."
            },
            {
              context: "Simba nhận thấy khi trò chuyện với Gemini, mỗi lần Gemini phản hồi, nó sẽ 'nhớ' những gì Simba đã nói ở các câu trước.",
              prompt: "Khả năng nhớ cuộc hội thoại này được gọi là gì?",
              options: [
                "Trí nhớ vĩnh viễn (Long-term Memory).",
                "Cửa sổ ngữ cảnh (Context Window) lưu giữ lịch sử chat.",
                "AI đang ghi âm lén Simba.",
                "Tự động lưu file vào ổ cứng."
              ],
              correctIndex: 1,
              hints: [
                "AI duy trì cuộc hội thoại bằng cách đưa toàn bộ lịch sử trò chuyện vào bộ nhớ tạm thời mỗi khi bạn gửi tin nhắn mới.",
                "Bộ nhớ tạm thời này có giới hạn và được gọi là một 'cửa sổ'.",
                "Đó chính là Cửa sổ ngữ cảnh (Context Window) chứa các tin nhắn cũ."
              ],
              explanation: "Chính xác! Gemini sử dụng Cửa sổ ngữ cảnh để lưu giữ các câu lệnh và phản hồi trước đó trong cùng một phiên chat, giúp cuộc trò chuyện diễn ra mạch lạc."
            },
            {
              context: "Simba nghe nói Gemini có thể giúp lập trình website.",
              prompt: "Gemini giúp Simba viết code bằng cách nào?",
              options: [
                "Gemini tự mở phần mềm lập trình trên máy của Simba và tự gõ.",
                "Gemini tạo ra các đoạn mã nguồn (HTML, CSS, JS) dựa trên mô tả yêu cầu của Simba để Simba copy vào dự án.",
                "Gemini bắt Simba phải tự đi học code chứ không giúp gì cả.",
                "Gemini tạo ra một file ảnh chụp màn hình chứa code."
              ],
              correctIndex: 1,
              hints: [
                "Gemini sẽ đưa ra mã nguồn dạng văn bản (text) trong các khối code (codeblocks).",
                "Simba chỉ cần đọc hiểu và copy đoạn mã đó về chạy thử.",
                "AI tạo ra mã nguồn dựa trên mô tả mong muốn của lập trình viên."
              ],
              explanation: "Chuẩn xác! Gemini có khả năng viết, sửa lỗi (debug) và giải thích mã nguồn cực tốt, đóng vai trò như một trợ lý lập trình đắc lực."
            }
          ]
        },
        {
          id: "canvas",
          title: "Canvas",
          description: "Không gian tương tác và chỉnh sửa mã nguồn trực tiếp cùng AI.",
          questions: [
            {
              context: "Simba đang dùng tính năng 'Canvas' (một giao diện chia đôi màn hình: một bên chat với AI, một bên hiển thị tài liệu/code).",
              prompt: "Tính năng Canvas sinh ra nhằm mục đích chính là gì?",
              options: [
                "Để Simba vừa học vừa chơi game ở bên cạnh.",
                "Để tạo không gian làm việc chung, giúp người dùng dễ dàng xem, sửa đổi trực tiếp code/văn bản mà không phải copy qua lại nhiều lần.",
                "Để trang trí cho website thêm nhiều màu sắc vẽ tranh.",
                "Để Gemini có chỗ nghỉ ngơi khi quá tải."
              ],
              correctIndex: 1,
              hints: [
                "Bình thường khi AI viết code dài, Simba phải cuộn lên cuộn xuống và copy rất mệt.",
                "Canvas đưa đoạn code sang một vùng riêng để Simba chỉnh sửa trực tiếp trên đó.",
                "Nó tối ưu cho việc cộng tác viết và sửa đổi code/văn bản."
              ],
              explanation: "Đúng vậy! Canvas cung cấp một không gian làm việc song song, giúp bạn dễ dàng chỉnh sửa, định dạng lại mã nguồn hoặc bài viết cùng AI một cách trực quan."
            },
            {
              context: "Simba muốn thay đổi một dòng chữ tiêu đề ngay trong khung Canvas mà không cần gõ lệnh chat kêu AI sửa.",
              prompt: "Simba có thể tự tay sửa dòng chữ đó trực tiếp trong Canvas không?",
              options: [
                "Không, chỉ có AI mới được quyền viết vào Canvas.",
                "Có, người dùng có thể nhấp chuột vào bất cứ đâu trong Canvas để tự chỉnh sửa nội dung như một trình soạn thảo thông thường.",
                "Có, nhưng Simba phải trả phí premium.",
                "Chỉ sửa được hình ảnh chứ không sửa được chữ."
              ],
              correctIndex: 1,
              hints: [
                "Canvas hoạt động như một trình soạn thảo tài liệu (giống Google Docs hay VS Code).",
                "Cả bạn và AI đều có thể cùng tác động lên nội dung đó.",
                "Người dùng hoàn toàn có quyền chỉnh sửa trực tiếp bằng bàn phím của mình."
              ],
              explanation: "Chính xác! Giao diện Canvas cho phép người dùng tự do chỉnh sửa trực tiếp nội dung (văn bản hoặc code) bất cứ lúc nào."
            },
            {
              context: "Simba thấy nút 'Xem trước' (Preview) hoặc nút chạy thử ngay cạnh khung Canvas chứa code HTML.",
              prompt: "Nút này có tác dụng gì đối với việc học làm web của Simba?",
              options: [
                "Để xem trước ảnh chân dung của sư tử Simba.",
                "Để biên dịch code HTML thành giao diện trang web thực tế ngay lập tức để học sinh đối chiếu kết quả.",
                "Để kiểm tra xem máy tính có bị nhiễm virus không.",
                "Để gửi bài tập về cho giáo viên chấm điểm."
              ],
              correctIndex: 1,
              hints: [
                "Code HTML chỉ là những dòng chữ khô khan, nút Preview sẽ biến nó thành giao diện web trực quan.",
                "Giúp Simba thấy ngay kết quả nút bấm hay hình ảnh hiển thị thế nào.",
                "Nó hiển thị kết quả trực quan của trang web từ mã nguồn."
              ],
              explanation: "Rất chính xác! Tính năng Preview trong Canvas giúp học sinh thấy ngay thành quả trang web của mình trông như thế nào khi chạy thực tế."
            },
            {
              context: "Khi viết code trong Canvas, Simba thấy một vài nút chức năng nhanh của AI như 'Sửa lỗi' (Fix bugs) hoặc 'Thêm bình luận' (Add comments).",
              prompt: "Nút 'Thêm bình luận' (Add comments) trong code giúp ích gì cho học sinh?",
              options: [
                "Để rủ bạn bè vào bình luận chém gió dưới trang web.",
                "Để AI chèn thêm các dòng giải thích (comments) bằng ngôn ngữ tự nhiên giúp học sinh hiểu các dòng code đó làm nhiệm vụ gì.",
                "Để đánh giá chất lượng của AI xem được mấy sao.",
                "Để báo cáo lỗi trực tiếp lên Google."
              ],
              correctIndex: 1,
              hints: [
                "Bình luận (comments) trong lập trình là những dòng chữ không chạy thành chương trình nhưng giúp người đọc hiểu code.",
                "Nó thường bắt đầu bằng ký hiệu `//` hoặc `/* */`.",
                "Nó giải thích ý nghĩa các khối code cho lập trình viên dễ đọc."
              ],
              explanation: "Chuẩn luôn! Thêm bình luận giúp code dễ đọc và dễ học hơn, đặc biệt là với các bạn mới làm quen với lập trình."
            },
            {
              context: "Simba lỡ tay xóa mất một đoạn code quan trọng trong Canvas và muốn khôi phục lại phiên bản cũ.",
              prompt: "Tính năng nào của Canvas giúp ích trong trường hợp này?",
              options: [
                "Không có cách nào, Simba phải tự gõ lại từ đầu.",
                "Tính năng lịch sử phiên bản (Version History) cho phép xem lại và khôi phục các trạng thái trước đó.",
                "Simba phải tắt máy tính đi và bật lại.",
                "Simba phải chat mắng AI tại sao lại xóa."
              ],
              correctIndex: 1,
              hints: [
                "Các công cụ làm việc thông minh thường ghi nhớ các bước thay đổi để bạn có thể quay lại quá khứ.",
                "Tính năng này gọi là Lịch sử phiên bản (Version History).",
                "Nó giúp khôi phục các bản nháp cũ của tài liệu."
              ],
              explanation: "Chính xác! Lịch sử phiên bản của Canvas lưu giữ các mốc thay đổi, giúp Simba dễ dàng 'quay ngược thời gian' để lấy lại đoạn code đã mất."
            },
            {
              context: "Simba muốn AI chuyển toàn bộ trang web từ tiếng Anh sang tiếng Việt trong Canvas.",
              prompt: "Simba nên làm thế nào?",
              options: [
                "Tự mình dịch từng chữ rồi gõ đè lên.",
                "Sử dụng công cụ dịch nhanh của AI tích hợp trong Canvas hoặc gõ yêu cầu vào khung chat.",
                "Xóa hết đi viết lại bằng tiếng Việt từ đầu.",
                "Nhờ giáo viên tiếng Anh dịch hộ."
              ],
              correctIndex: 1,
              hints: [
                "AI có thế mạnh rất lớn về xử lý ngôn ngữ và nó đang làm việc chung với bạn trên Canvas.",
                "Bạn chỉ cần nhờ AI thực hiện thao tác dịch ngay trên nội dung Canvas đang mở.",
                "Sử dụng tính năng dịch trực tiếp của trợ lý AI."
              ],
              explanation: "Đúng rồi! Bạn có thể quét chọn văn bản hoặc ra lệnh cho AI trong Canvas dịch toàn bộ nội dung sang ngôn ngữ mong muốn chỉ trong vài giây."
            },
            {
              context: "Simba nhận thấy Canvas hiển thị các màu sắc khác nhau cho các từ khóa như `<html>`, `<body>`, `color`, `font-size`.",
              prompt: "Tính năng làm nổi bật cú pháp bằng màu sắc này được gọi là gì?",
              options: [
                "Tô màu nghệ thuật cho vui mắt.",
                "Làm nổi bật cú pháp (Syntax Highlighting) giúp lập trình viên dễ phân biệt các thành phần code.",
                "Lỗi hiển thị màn hình bị nhòe màu.",
                "AI đang tự vẽ tranh lên code."
              ],
              correctIndex: 1,
              hints: [
                "Nếu toàn bộ code chỉ có một màu đen, ta rất khó phân biệt đâu là thẻ HTML, đâu là thuộc tính CSS.",
                "Tô màu cú pháp giúp tăng tốc độ đọc hiểu code.",
                "Tên gọi kỹ thuật của nó là Syntax Highlighting."
              ],
              explanation: "Chuẩn xác! Syntax Highlighting là tính năng cơ bản của mọi trình soạn thảo code, giúp người học phân biệt các phần tử cú pháp khác nhau qua màu sắc trực quan."
            },
            {
              context: "Simba muốn thêm một nút bấm mới vào trang web trong Canvas nhưng không biết thẻ HTML của nút bấm viết thế nào.",
              prompt: "Cách làm nào thể hiện đúng tinh thần 'Học cùng AI' nhất?",
              options: [
                "Bỏ cuộc không làm nút bấm nữa.",
                "Chat nhờ AI chèn hộ nút bấm vào đúng vị trí trên Canvas, sau đó quan sát cách AI viết thẻ đó để học tập.",
                "Lên mạng chép đại một đoạn code lạ hoắc bỏ vào.",
                "Tự gõ bừa các ký tự mong rằng nó sẽ chạy."
              ],
              correctIndex: 1,
              hints: [
                "Chúng ta nên tận dụng AI làm người hướng dẫn trực quan.",
                "AI sẽ viết code mẫu và giải thích cấu trúc thẻ ngay trên màn hình Canvas của bạn.",
                "Cộng tác với AI để chèn code và học hỏi cú pháp từ hành động đó."
              ],
              explanation: "Rất tốt! Việc quan sát AI viết code trực tiếp trên Canvas giúp học sinh nhanh chóng nắm bắt các cấu trúc thẻ HTML mới một cách thực tiễn."
            },
            {
              context: "Simba thấy nút 'Thu gọn/Mở rộng' khung chat bên cạnh Canvas.",
              prompt: "Khi thu gọn khung chat, Simba sẽ tập trung vào việc gì?",
              options: [
                "Để đi ngủ.",
                "Để có không gian rộng rãi tối đa tập trung đọc, chỉnh sửa code và xem trước trang web trên Canvas.",
                "Để ẩn AI đi không cho AI nói nữa.",
                "Để màn hình trông ngầu hơn."
              ],
              correctIndex: 1,
              hints: [
                "Đôi khi chúng ta cần màn hình lớn để nhìn rõ bố cục trang web preview.",
                "Khi đã có code thô, việc chat không còn quá cần thiết nữa.",
                "Thu gọn chat giúp mở rộng không gian cho trình soạn thảo code."
              ],
              explanation: "Chính xác! Thu gọn khung chat giúp tối ưu hóa diện tích hiển thị code và giao diện xem trước (Preview), giúp Simba làm việc tập trung hơn."
            },
            {
              context: "AI gợi ý sửa một đoạn code trong Canvas của Simba để tối ưu hóa màu nền nút bấm.",
              prompt: "Simba nên phản ứng thế nào để kiểm soát tốt nhất mã nguồn của mình?",
              options: [
                "Đồng ý nhắm mắt cho AI tự sửa hết mà không cần đọc lại.",
                "Xem kỹ phần code khác biệt (Diff view - phần màu xanh lá là thêm mới, màu đỏ là bị xóa) rồi mới bấm chấp nhận (Accept) thay đổi.",
                "Từ chối thẳng thừng vì không tin tưởng AI.",
                "Tắt trang web đi bật lại."
              ],
              correctIndex: 1,
              hints: [
                "Trình xem Diff (khác biệt) giúp bạn kiểm soát chính xác dòng code nào sắp được thay đổi.",
                "Nó hiển thị rõ phần màu đỏ (xóa) và xanh (thêm).",
                "Xem xét và phê duyệt các thay đổi của AI một cách thông minh."
              ],
              explanation: "Chuẩn luôn! Việc kiểm tra kỹ phần khác biệt (Diff) trước khi áp dụng giúp bạn hiểu rõ AI đã thay đổi những gì và học hỏi từ các sửa đổi đó."
            }
          ]
        },
        {
          id: "website",
          title: "Website",
          description: "Tìm hiểu khái niệm trang web và cách thế giới internet vận hành.",
          questions: [
            {
              context: "Simba muốn giải thích cho em bé sư tử hiểu 'Trang web (Website)' là gì.",
              prompt: "Định nghĩa nào dưới đây dễ hiểu và chính xác nhất cho học sinh?",
              options: [
                "Một tập hợp các trang thông tin chứa văn bản, hình ảnh, video... được liên kết với nhau và hiển thị trên internet thông qua trình duyệt.",
                "Một phần cứng máy tính khổng lồ đặt trong phòng lạnh.",
                "Một ứng dụng chỉ chạy được khi không có mạng internet.",
                "Một trò chơi điện tử trực tuyến."
              ],
              correctIndex: 0,
              hints: [
                "Bạn truy cập các trang như Youtube, Google bằng trình duyệt (Chrome, Safari). Đó chính là các trang web.",
                "Các trang này chứa thông tin và được liên kết chặt chẽ với nhau qua các đường link.",
                "Đó là tập hợp các trang nội dung số chạy trên mạng internet."
              ],
              explanation: "Chính xác! Website là một tập hợp các trang web con chứa thông tin (chữ, ảnh, video) được liên kết với nhau và được mở bằng trình duyệt web."
            },
            {
              context: "Simba mở trình duyệt Google Chrome trên máy tính để đọc tin tức.",
              prompt: "Trình duyệt web (Web Browser) đóng vai trò gì trong việc hiển thị website?",
              options: [
                "Nó là nơi lưu trữ toàn bộ các trang web trên thế giới.",
                "Nó là công cụ dùng để dịch mã nguồn (HTML, CSS, JS) thành giao diện hình ảnh và tương tác trực quan cho con người đọc.",
                "Nó là một loại dây cáp kết nối internet.",
                "Trình duyệt là tên gọi khác của mạng Wi-Fi."
              ],
              correctIndex: 1,
              hints: [
                "Code web gốc chỉ là các thẻ chữ khó hiểu, con người không thể đọc trực tiếp để giải trí.",
                "Trình duyệt đóng vai trò như một 'thông dịch viên' vẽ lại các thẻ chữ đó thành nút bấm, hình ảnh đẹp đẽ.",
                "Nó biên dịch mã nguồn thành giao diện đồ họa trực quan."
              ],
              explanation: "Đúng rồi! Trình duyệt web (như Chrome, Edge, Safari) đọc các tệp mã nguồn HTML/CSS/JS và vẽ chúng thành giao diện trực quan cho người dùng tương tác."
            },
            {
              context: "Simba gõ địa chỉ `sutucon.com` vào thanh địa chỉ của trình duyệt.",
              prompt: "Địa chỉ `sutucon.com` được gọi là gì trong thế giới mạng?",
              options: [
                "Tên miền (Domain name) - đóng vai trò như địa chỉ nhà của trang web.",
                "Số điện thoại của máy chủ web.",
                "Mật khẩu để truy cập internet.",
                "Tên của người tạo ra trang web."
              ],
              correctIndex: 0,
              hints: [
                "Để người khác tìm đến nhà bạn, bạn cần một địa chỉ cụ thể.",
                "Tên miền giúp người dùng không phải nhớ các dãy số IP phức tạp (như 192.168.1.1).",
                "Đó chính là Tên miền (Domain Name)."
              ],
              explanation: "Quá chuẩn! Tên miền (Domain Name) là địa chỉ định danh của một website trên internet, giúp người dùng dễ dàng truy cập thay vì nhớ địa chỉ IP dạng số khô khan."
            },
            {
              context: "Simba thắc mắc: 'Khi mình tắt máy tính của mình đi, tại sao người khác vẫn vào được trang web của mình?'.",
              prompt: "Nguyên nhân là vì trang web của Simba đang được lưu trữ ở đâu?",
              options: [
                "Lưu trên dịch vụ đám mây ảo không cần máy tính nào chạy cả.",
                "Lưu trên Máy chủ (Server) - một máy tính đặc biệt luôn bật 24/7 và kết nối internet liên tục.",
                "Lưu trong bộ nhớ của vệ tinh nhân tạo ngoài vũ trụ.",
                "Lưu trực tiếp trong trình duyệt của tất cả mọi người trên thế giới."
              ],
              correctIndex: 1,
              hints: [
                "Trang web cần được chứa trong một thiết bị phần cứng luôn hoạt động ngày đêm.",
                "Thiết bị này 'phục vụ' (serve) dữ liệu cho những ai gửi yêu cầu đến.",
                "Thiết bị này được gọi là Máy chủ (Server)."
              ],
              explanation: "Rất chính xác! Website được lưu trữ (host) trên các Máy chủ (Server). Máy chủ là các máy tính chuyên dụng hoạt động liên tục 24/7 để gửi dữ liệu trang web cho bất kỳ ai truy cập."
            },
            {
              context: "Simba muốn xây dựng cấu trúc nội dung cơ bản của một trang web (như tạo tiêu đề, đoạn văn, ảnh).",
              prompt: "Simba phải sử dụng ngôn ngữ lập trình/đánh dấu nào đầu tiên?",
              options: [
                "Python",
                "HTML (HyperText Markup Language)",
                "CSS (Cascading Style Sheets)",
                "JavaScript"
              ],
              correctIndex: 1,
              hints: [
                "Ngôn ngữ này đóng vai trò như 'khung xương' dựng nên các phần tử thô của trang web.",
                "Nó sử dụng các cặp thẻ như `<h1>`, `<p>`, `<img>`.",
                "Nó là viết tắt của HyperText Markup Language."
              ],
              explanation: "Chính xác! HTML là ngôn ngữ đánh dấu siêu văn bản, được dùng để định hình cấu trúc và nội dung cơ bản cho mọi trang web."
            },
            {
              context: "Simba thấy trang web của mình đã có chữ nhưng trông rất xấu xí, các nút bấm thì vuông vức và không có màu sắc.",
              prompt: "Simba cần dùng ngôn ngữ nào để 'trang điểm' (chỉnh màu sắc, font chữ, bố cục) cho trang web đẹp lên?",
              options: [
                "C++",
                "HTML",
                "CSS (Cascading Style Sheets)",
                "SQL"
              ],
              correctIndex: 2,
              hints: [
                "Ngôn ngữ này giống như lớp sơn và trang phục làm đẹp cho khung xương HTML.",
                "Nó sử dụng các thuộc tính như `color`, `background-color`, `border-radius`.",
                "Tên của nó là Cascading Style Sheets."
              ],
              explanation: "Đúng vậy! CSS là ngôn ngữ định kiểu dáng, giúp chúng ta thay đổi màu sắc, font chữ, khoảng cách và bố cục để website trở nên đẹp mắt và chuyên nghiệp hơn."
            },
            {
              context: "Simba muốn khi người dùng bấm vào nút 'Thả tim', số lượt thích trên trang web sẽ tự động tăng lên 1 và màn hình nổ pháo hoa.",
              prompt: "Ngôn ngữ nào giúp tạo ra các hiệu ứng tương tác động và logic xử lý này?",
              options: [
                "HTML",
                "CSS",
                "JavaScript",
                "Python"
              ],
              correctIndex: 2,
              hints: [
                "Ngôn ngữ này đóng vai trò như 'bộ não' và 'cơ bắp' điều khiển các hành động thông minh của trang web.",
                "Nó là ngôn ngữ lập trình chạy trực tiếp trên trình duyệt của người dùng.",
                "Tên nó bắt đầu bằng chữ 'Java' nhưng không phải là Java."
              ],
              explanation: "Chuẩn xác! JavaScript là ngôn ngữ lập trình giúp tạo ra các tương tác động, xử lý logic, tính toán và các hoạt ảnh mượt mà trên website."
            },
            {
              context: "Simba nhìn thấy một đường dẫn có dạng `https://sutucon.com/about.html`.",
              prompt: "Phần `https://` ở đầu địa chỉ trang web thể hiện điều gì?",
              options: [
                "Một loại mã khóa bí mật chỉ admin mới biết.",
                "Giao thức truyền tải siêu văn bản bảo mật (Hypertext Transfer Protocol Secure) giúp mã hóa dữ liệu truyền đi an toàn.",
                "Tên viết tắt của công ty thiết kế web.",
                "Ký hiệu bắt buộc không có ý nghĩa gì."
              ],
              correctIndex: 1,
              hints: [
                "Chữ 'S' ở cuối cùng là viết tắt của 'Secure' (An toàn/Bảo mật).",
                "Nó đảm bảo thông tin Simba gửi đi (như mật khẩu, ảnh) không bị kẻ xấu nghe lén trên đường truyền.",
                "Đây là giao thức truyền dữ liệu an toàn trên web."
              ],
              explanation: "Rất tốt! HTTPS là giao thức truyền tải an toàn, giúp mã hóa thông tin giữa trình duyệt của bạn và máy chủ, bảo vệ thông tin cá nhân khỏi hacker."
            },
            {
              context: "Simba làm một trang web rất đẹp trên máy tính của mình (lưu ở file `index.html` trong ổ đĩa D). Bạn của Simba ở xa muốn xem trang web này.",
              prompt: "Bạn của Simba có thể truy cập trực tiếp vào ổ đĩa D của Simba để xem không?",
              options: [
                "Có, chỉ cần nhập đường dẫn `D:/index.html` trên máy của bạn là được.",
                "Không, Simba phải 'xuất bản/đưa lên mạng' (deploy/host) file đó lên một máy chủ công cộng để cấp đường link truy cập trực tuyến.",
                "Có, nhưng máy tính của Simba phải cắm sạc liên tục.",
                "Không, chỉ xem được qua chụp ảnh màn hình gửi qua Zalo."
              ],
              correctIndex: 1,
              hints: [
                "Ổ đĩa D trên máy cá nhân là bộ nhớ cục bộ (local), người ngoài không thể kết nối mạng vào đó được.",
                "Để chia sẻ toàn cầu, file cần được đặt trên một máy chủ có IP công khai.",
                "Quá trình đưa web lên máy chủ công cộng được gọi là Deploy (Triển khai) hoặc Hosting."
              ],
              explanation: "Chính xác! Để người khác xem được website, bạn cần đưa các file mã nguồn lên một dịch vụ lưu trữ web (web hosting) để họ truy cập qua đường link công cộng."
            },
            {
              context: "Simba muốn thiết kế một website hiển thị đẹp cả trên điện thoại di động lẫn máy tính để bàn.",
              prompt: "Khái niệm thiết kế thích ứng với nhiều kích thước màn hình này gọi là gì?",
              options: [
                "Thiết kế đa sắc màu.",
                "Thiết kế web đáp ứng (Responsive Web Design).",
                "Thiết kế web siêu tốc.",
                "Thiết kế web di động đơn giản."
              ],
              correctIndex: 1,
              hints: [
                "Giao diện cần 'đáp ứng' và tự động co giãn, sắp xếp lại bố cục tùy theo màn hình to hay nhỏ.",
                "Từ tiếng Anh tương ứng bắt đầu bằng chữ 'R'.",
                "Đó chính là Responsive Web Design."
              ],
              explanation: "Chuẩn luôn! Responsive Web Design (Thiết kế web đáp ứng) là kỹ thuật giúp giao diện tự động điều chỉnh tối ưu cho mọi kích thước màn hình thiết bị."
            }
          ]
        },
        {
          id: "upload_files",
          title: "Upload files",
          description: "Nắm vững cách tải tệp tin lên trang web và các quy tắc bảo mật tệp tin.",
          questions: [
            {
              context: "Simba muốn thay đổi ảnh đại diện trên website cá nhân bằng cách tải một bức ảnh từ máy tính lên hệ thống.",
              prompt: "Hành động gửi tệp tin từ máy tính cá nhân lên máy chủ web được gọi là gì?",
              options: [
                "Download (Tải xuống).",
                "Upload (Tải lên).",
                "Copy (Sao chép).",
                "Install (Cài đặt)."
              ],
              correctIndex: 1,
              hints: [
                "Dữ liệu đi từ thiết bị của bạn 'lên' (Up) máy chủ internet.",
                "Từ này trái nghĩa với từ Download.",
                "Đó chính là hành động 'Upload' tệp tin."
              ],
              explanation: "Chính xác! Upload (Tải lên) là quá trình truyền tải dữ liệu, tệp tin từ thiết bị cục bộ (như điện thoại, máy tính) lên một máy chủ từ xa qua internet."
            },
            {
              context: "Simba thấy trên trang web có một khu vực ghi: 'Kéo thả tệp tin vào đây'.",
              prompt: "Ngoài việc bấm nút chọn file, Simba có thể làm gì để upload ảnh nhanh hơn?",
              options: [
                "Simba không thể kéo thả vì máy tính sẽ bị đơ.",
                "Kéo trực tiếp tệp ảnh từ thư mục máy tính và thả vào vùng chỉ định trên trình duyệt (Drag and Drop).",
                "Chụp ảnh màn hình thư mục chứa ảnh rồi gửi cho AI.",
                "Gõ tên file ảnh vào khung chat."
              ],
              correctIndex: 1,
              hints: [
                "Hành động này tiếng Anh gọi là Drag & Drop.",
                "Bạn chỉ cần bấm giữ chuột vào file ảnh, di chuyển vào trình duyệt rồi thả chuột ra.",
                "Đó là thao tác 'Kéo và Thả' tệp tin trực tiếp."
              ],
              explanation: "Đúng vậy! Tính năng kéo thả (Drag and Drop) giúp trải nghiệm upload file trở nên trực quan, nhanh chóng và thân thiện hơn với người dùng."
            },
            {
              context: "Simba muốn tải ảnh của mình lên web, ảnh có định dạng là `.png` hoặc `.jpg`.",
              prompt: "Hệ thống có nên cho phép Simba upload tệp tin có đuôi là `.exe` hoặc `.bat` lên làm ảnh đại diện không?",
              options: [
                "Có, vì tệp tin nào cũng là dữ liệu, hệ thống nhận hết.",
                "Không, vì `.exe` và `.bat` là các tệp thực thi chương trình, có thể chứa virus phá hoại hệ thống và không phải định dạng ảnh.",
                "Có, nếu Simba đổi tên đuôi file thành `.png` là được.",
                "Không, vì tệp `.exe` có màu sắc không đẹp."
              ],
              correctIndex: 1,
              hints: [
                "Hệ thống cần bảo vệ an toàn cho máy chủ và người dùng khác tránh xa mã độc hại.",
                "Định dạng ảnh phổ biến chỉ bao gồm .png, .jpg, .webp, .gif...",
                "Tệp tin thực thi (.exe) rất nguy hiểm nếu được phép tải lên tự do."
              ],
              explanation: "Rất chính xác! Việc giới hạn định dạng tệp tin (File Extension Validation) là cực kỳ quan trọng để ngăn chặn người dùng vô tình hoặc cố ý tải lên các phần mềm độc hại (virus) dạng `.exe` hay `.sh`."
            },
            {
              context: "Simba thiết lập một ô input trong code để người dùng tải ảnh lên: `<input type='file' accept='image/*'>`.",
              prompt: "Thuộc tính `accept='image/*'` trong đoạn code trên có tác dụng gì?",
              options: [
                "Bắt buộc người dùng phải đồng ý với điều khoản sử dụng.",
                "Chỉ cho phép người dùng chọn và tải lên các tệp tin có định dạng là hình ảnh (như png, jpg, gif...).",
                "Tự động làm đẹp bức ảnh được tải lên.",
                "Chỉ chấp nhận các bức ảnh chụp sư tử."
              ],
              correctIndex: 1,
              hints: [
                "Chữ 'accept' trong tiếng Anh nghĩa là chấp nhận.",
                "`image/*` nghĩa là tất cả các định dạng thuộc nhóm hình ảnh.",
                "Nó lọc các loại tệp tin ngay khi người dùng mở hộp thoại chọn file."
              ],
              explanation: "Chuẩn luôn! Thuộc tính `accept` giúp giới hạn loại tệp tin được phép chọn ngay từ phía trình duyệt, giúp người dùng không chọn nhầm định dạng file."
            },
            {
              context: "Simba muốn tải một video HD dung lượng 2GB lên trang web cá nhân miễn phí của mình.",
              prompt: "Tại sao hệ thống thường báo lỗi và giới hạn kích thước tệp tải lên (ví dụ: tối đa 10MB)?",
              options: [
                "Vì hệ thống ghét xem video của Simba.",
                "Để tiết kiệm dung lượng lưu trữ trên máy chủ và tránh làm nghẽn băng thông đường truyền internet.",
                "Vì video 2GB chứa quá nhiều chữ AI không đọc được.",
                "Vì máy tính không thể chứa được file quá 10MB."
              ],
              correctIndex: 1,
              hints: [
                "Băng thông và dung lượng đĩa cứng của máy chủ là có giới hạn và tốn chi phí.",
                "File quá nặng sẽ khiến việc tải lên mất nhiều thời gian và dễ bị đứt quãng giữa chừng.",
                "Đó là giải pháp bảo vệ tài nguyên máy chủ và đường truyền."
              ],
              explanation: "Chính xác! Giới hạn dung lượng file (Max File Size Limit) giúp bảo vệ máy chủ không bị quá tải bộ nhớ và ngăn chặn việc lãng phí tài nguyên băng thông mạng."
            },
            {
              context: "Simba thắc mắc làm thế nào trang web biết được tệp tin đã tải lên thành công hay chưa.",
              prompt: "Trình duyệt thường hiển thị thành phần giao diện nào để người dùng theo dõi tiến trình upload?",
              options: [
                "Một chiếc đồng hồ đếm ngược thời gian.",
                "Thanh tiến trình tải lên (Upload Progress Bar) chạy từ 0% đến 100%.",
                "Một trò chơi xếp hình để giải trí lúc chờ.",
                "Màn hình tự động nhấp nháy liên tục."
              ],
              correctIndex: 1,
              hints: [
                "Nó giúp bạn biết được lượng phần trăm dữ liệu đã được gửi đi thành công.",
                "Khi đạt 100%, tệp tin đã nằm an toàn trên máy chủ.",
                "Đó là thanh trạng thái / tiến trình (Progress Bar)."
              ],
              explanation: "Đúng vậy! Thanh tiến trình tải lên (Progress Bar) cung cấp phản hồi trực quan (Visual Feedback) thời gian thực, giúp người dùng biết tệp tin của mình đang được xử lý ở mức độ nào."
            },
            {
              context: "Sau khi Simba upload một bức ảnh lên trang web, hệ thống trả về một đường link có dạng `https://sutucon.com/uploads/simba-profile.png`.",
              prompt: "Đường link này dùng để làm gì?",
              options: [
                "Để Simba gửi cho bạn bè tải ảnh về máy của họ.",
                "Để chèn vào thuộc tính `src` của thẻ `<img>` giúp hiển thị bức ảnh đó lên trang web cho tất cả mọi người cùng xem.",
                "Để lưu làm mật khẩu tài khoản.",
                "Cả phương án A và B đều đúng."
              ],
              correctIndex: 3,
              hints: [
                "Bức ảnh giờ đã nằm trên máy chủ công cộng, có một địa chỉ URL riêng.",
                "URL này vừa có thể dùng để xem trực tiếp trên trình duyệt, vừa có thể nhúng vào code HTML.",
                "Đường link này phục vụ cả mục đích chia sẻ và hiển thị."
              ],
              explanation: "Rất tốt! Tệp tin sau khi upload lên máy chủ sẽ có một địa chỉ URL tĩnh. Bạn có thể dùng URL này để chia sẻ hoặc nhúng trực tiếp vào thẻ HTML hiển thị trên web."
            },
            {
              context: "Simba muốn cho phép các bạn học sinh tải lên bài tập nhóm gồm nhiều ảnh cùng một lúc.",
              prompt: "Simba cần thêm thuộc tính nào vào thẻ `<input type='file'>`?",
              options: [
                "accept='all'",
                "multiple",
                "upload-many",
                "allow-multiple-files"
              ],
              correctIndex: 1,
              hints: [
                "Từ này trong tiếng Anh có nghĩa là 'nhiều', 'đa dạng'.",
                "Nó cho phép giữ phím Ctrl hoặc Shift để chọn nhiều file một lúc.",
                "Thuộc tính này chỉ có một từ duy nhất: `multiple`."
              ],
              explanation: "Chính xác! Thêm thuộc tính `multiple` vào thẻ input file cho phép người dùng chọn và upload nhiều tệp tin cùng một lúc."
            },
            {
              context: "Simba upload một file ảnh tên là `ảnh đại diện của tớ.png` (có dấu tiếng Việt và khoảng trắng). Hệ thống báo lỗi hoặc tự động đổi tên file thành `anh-dai-dien-cua-to.png`.",
              prompt: "Tại sao hệ thống lại khuyến khích hoặc tự động chuẩn hóa tên file như vậy?",
              options: [
                "Vì máy chủ không thích chữ tiếng Việt.",
                "Để tránh lỗi đường link URL khi hiển thị trên các trình duyệt cũ hoặc các hệ điều hành máy chủ khác nhau vốn không hỗ trợ khoảng trắng và ký tự có dấu.",
                "Đổi tên cho ngắn gọn dễ nhớ hơn.",
                "Tên file cũ bị trùng với tên của Simba."
              ],
              correctIndex: 1,
              hints: [
                "Khoảng trắng trong URL thường bị biến thành ký tự lạ tai hại như `%20`.",
                "Ký tự có dấu tiếng Việt có thể gây lỗi đường dẫn tệp tin trên máy chủ Linux.",
                "Chuẩn hóa tên file giúp đường dẫn web luôn an toàn và ổn định."
              ],
              explanation: "Chuẩn xác! Việc chuẩn hóa tên file (loại bỏ dấu tiếng Việt, thay khoảng trắng bằng dấu gạch ngang) giúp đường dẫn URL hoạt động ổn định trên mọi máy chủ và trình duyệt web toàn cầu."
            },
            {
              context: "Simba upload nhầm một bức ảnh nhạy cảm hoặc vi phạm bản quyền lên trang web của trường.",
              prompt: "Quy trình xử lý an toàn nào hệ thống nên có đối với các file được tải lên công cộng?",
              options: [
                "Hệ thống tự động xóa toàn bộ website đi.",
                "Hệ thống cần có công cụ quét mã độc, nhận diện nội dung vi phạm tự động và cho phép quản trị viên (Admin) dễ dàng xóa file khỏi máy chủ.",
                "Hệ thống giả vờ như không thấy gì xảy ra.",
                "Bắt Simba phải đền tiền cho trường."
              ],
              correctIndex: 1,
              hints: [
                "Việc quản lý nội dung tải lên đòi hỏi kiểm soát an toàn thông tin.",
                "Cần có bộ lọc nội dung tự động hoặc quyền can thiệp của admin để xóa bỏ file xấu.",
                "Đó chính là quy trình kiểm duyệt và dọn dẹp dữ liệu (Content Moderation)."
              ],
              explanation: "Rất tốt! Mọi hệ thống cho phép upload file công cộng đều cần các biện pháp bảo mật như quét virus, kiểm duyệt nội dung (Content Moderation) và quản lý quyền xóa file để đảm bảo môi trường mạng an toàn."
            }
          ]
        }
      ]
    },
    {
      id: "unit2",
      title: "Unit 2: Tạo website sở thích",
      concepts: [
        {
          id: "prompt",
          title: "Prompt",
          description: "Nghệ thuật giao tiếp hiệu quả với AI thông qua câu lệnh.",
          questions: [
            {
              context: "Simba muốn AI viết một bài giới thiệu về câu lạc bộ bóng đá của mình.",
              prompt: "Khái niệm 'Prompt' (câu lệnh) trong ngữ cảnh làm việc với AI được hiểu như thế nào?",
              options: [
                "Một đoạn mã lập trình phức tạp bằng tiếng Anh.",
                "Đoạn văn bản chứa yêu cầu, câu hỏi hoặc hướng dẫn mà người dùng gửi cho AI để nhận lại kết quả mong muốn.",
                "Mật khẩu để đăng nhập vào tài khoản AI.",
                "Tên của một dòng máy tính mới."
              ],
              correctIndex: 1,
              hints: [
                "Mỗi khi bạn gõ tin nhắn kêu Gemini làm cái này, cái kia, tin nhắn đó chính là gì?",
                "Nó là đầu vào (input) dạng văn bản định hướng cho AI hành động.",
                "Đó là câu lệnh hướng dẫn AI."
              ],
              explanation: "Chính xác! Prompt (câu lệnh) là bất kỳ đoạn văn bản, hướng dẫn hoặc câu hỏi nào bạn gửi cho AI để dẫn dắt nó tạo ra nội dung phản hồi tương ứng."
            },
            {
              context: "Simba gửi câu lệnh: 'Hãy viết code web'. AI trả về một đoạn code quá chung chung và không đúng ý Simba.",
              prompt: "Tại sao prompt trên lại chưa hiệu quả?",
              options: [
                "Vì AI bị hỏng không biết viết code.",
                "Vì prompt quá ngắn gọn, thiếu thông tin cụ thể về nội dung, giao diện và tính năng của trang web mong muốn.",
                "Vì Simba không gõ chữ 'Làm ơn'.",
                "Vì viết code web là việc bất khả thi với AI."
              ],
              correctIndex: 1,
              hints: [
                "AI cần biết rõ: Web về chủ đề gì? Có nút bấm nào? Màu sắc ra sao?",
                "Prompt càng mơ hồ, kết quả AI trả về càng chung chung.",
                "Một prompt tốt cần có đủ ngữ cảnh và yêu cầu chi tiết."
              ],
              explanation: "Đúng vậy! Một prompt quá ngắn và mơ hồ sẽ khiến AI không hiểu rõ mục tiêu. Để có kết quả tốt, prompt cần chi tiết, rõ ràng và đầy đủ ngữ cảnh."
            },
            {
              context: "Simba cải tiến prompt: 'Hãy viết code HTML tạo một trang web giới thiệu câu lạc bộ bóng đá Simba FC. Trang web có nền màu cỏ xanh lá, tiêu đề màu trắng và có một nút bấm để đăng ký tham gia'.",
              prompt: "Prompt mới này hiệu quả hơn nhờ chứa các yếu tố quan trọng nào?",
              options: [
                "Chứa thông tin về bản quyền bóng đá.",
                "Chứa đầy đủ: Vai trò (HTML), Chủ đề (Simba FC), Giao diện (nền xanh, tiêu đề trắng) và Tính năng (nút đăng ký).",
                "Dài hơn gấp 3 lần câu cũ.",
                "Được viết bằng font chữ in đậm."
              ],
              correctIndex: 1,
              hints: [
                "Nó chỉ rõ ngôn ngữ lập trình cần dùng là gì.",
                "Nó mô tả rõ các chi tiết hình ảnh và nút bấm cụ thể.",
                "Đó chính là việc cung cấp đầy đủ ngữ cảnh (Context) và yêu cầu đầu ra rõ ràng."
              ],
              explanation: "Rất chính xác! Bằng cách cung cấp chủ đề cụ thể và các yêu cầu thiết kế chi tiết, Simba đã giúp AI định hình chính xác sản phẩm cần tạo ra."
            },
            {
              context: "Simba muốn AI trả lời với vai trò là một chuyên gia thiết kế đồ họa lão luyện.",
              prompt: "Simba nên áp dụng kỹ thuật viết prompt nào dưới đây?",
              options: [
                "Yêu cầu AI tự động đổi tên thành tên nhà thiết kế.",
                "Thiết lập vai trò (Role/Persona) cho AI ngay đầu câu lệnh (Ví dụ: 'Bạn là một chuyên gia UI/UX hàng đầu...').",
                "Không cần thiết lập gì, AI luôn tự biết vai trò của mình.",
                "Mua tài khoản thiết kế đắt tiền."
              ],
              correctIndex: 1,
              hints: [
                "Bạn muốn AI hành xử và dùng ngôn từ của một đối tượng cụ thể nào đó.",
                "Hãy gán cho nó một tính cách hoặc một chức danh nghề nghiệp.",
                "Kỹ thuật này gọi là Gán vai trò (Roleplay / Persona)."
              ],
              explanation: "Chuẩn luôn! Việc thiết lập vai trò (Persona) giúp AI giới hạn phạm vi kiến thức và sử dụng đúng văn phong chuyên môn phù hợp với yêu cầu của bạn."
            },
            {
              context: "Simba muốn AI tạo ra danh sách các thẻ HTML dưới dạng một bảng (Table) chứ không muốn dạng danh sách gạch đầu dòng.",
              prompt: "Yêu cầu này thuộc về thành phần nào trong một prompt tiêu chuẩn?",
              options: [
                "Ngữ cảnh (Context).",
                "Định dạng đầu ra (Output Format).",
                "Dữ liệu đầu vào (Input Data).",
                "Giới hạn (Constraints)."
              ],
              correctIndex: 1,
              hints: [
                "Simba đang yêu cầu 'hình thức hiển thị' của kết quả trả về.",
                "Các hình thức có thể là: bảng biểu, đoạn văn, file code, sơ đồ...",
                "Đó chính là đặc tả Định dạng đầu ra (Output Format)."
              ],
              explanation: "Chính xác! Chỉ định rõ định dạng đầu ra (như bảng biểu, mã nguồn, gạch đầu dòng, ngôn ngữ...) giúp bạn tiết kiệm thời gian chỉnh sửa kết quả sau đó."
            },
            {
              context: "Simba muốn AI viết bài viết nhưng tuyệt đối không được sử dụng các từ tiếng Anh mượn.",
              prompt: "Yêu cầu 'tuyệt đối không sử dụng các từ tiếng Anh' được gọi là gì trong prompt?",
              options: [
                "Yêu cầu bổ sung.",
                "Giới hạn/Ràng buộc (Constraints).",
                "Mẹo viết prompt.",
                "Lỗi cú pháp."
              ],
              correctIndex: 1,
              hints: [
                "Đây là những việc AI 'không được phép' làm hoặc những ranh giới nó phải tuân thủ.",
                "Từ này thể hiện sự thắt chặt điều kiện.",
                "Đó là các Ràng buộc (Constraints)."
              ],
              explanation: "Đúng vậy! Ràng buộc (Constraints) giúp AI tránh xa các nội dung ngoài ý muốn, đảm bảo sản phẩm tuân thủ đúng các quy tắc khắt khe của bạn."
            },
            {
              context: "Simba gửi một đoạn văn tiếng Anh dài và yêu cầu AI: 'Hãy tóm tắt đoạn văn này trong 3 câu'.",
              prompt: "Đoạn văn tiếng Anh dài đóng vai trò là thành phần nào trong prompt?",
              options: [
                "Nhiệm vụ chính (Task).",
                "Dữ liệu đầu vào (Input Data).",
                "Định dạng đầu ra (Output Format).",
                "Gợi ý (Hints)."
              ],
              correctIndex: 1,
              hints: [
                "Đây là nguyên liệu thô mà Simba đưa cho AI để xử lý.",
                "Không có đoạn văn này, AI sẽ không biết phải tóm tắt cái gì.",
                "Nó là Dữ liệu đầu vào (Input Data)."
              ],
              explanation: "Rất tốt! Dữ liệu đầu vào (Input Data) là nội dung thô (bài báo, đoạn code lỗi, bảng số liệu) mà bạn cung cấp để AI phân tích hoặc xử lý dựa trên nhiệm vụ được giao."
            },
            {
              context: "Simba muốn AI viết code tạo hiệu ứng tuyết rơi. AI viết lần đầu chạy bị giật lag. Simba chat tiếp: 'Hãy tối ưu lại code trên để chạy mượt mà hơn và không dùng thư viện ngoài'.",
              prompt: "Hành động gửi thêm câu lệnh để tinh chỉnh kết quả cũ được gọi là gì?",
              options: [
                "Khởi động lại AI.",
                "Prompt lặp/Hội thoại tiếp nối (Iterative Prompting / Follow-up Prompt).",
                "Spam tin nhắn làm phiền AI.",
                "Lập trình hướng đối tượng."
              ],
              correctIndex: 1,
              hints: [
                "Bạn không bỏ đi làm lại từ đầu mà tiếp tục trò chuyện dựa trên kết quả cũ.",
                "Làm việc với AI là một quá trình tương tác nhiều bước liên tục.",
                "Đó là Iterative Prompting (Viết prompt lặp tinh chỉnh)."
              ],
              explanation: "Chính xác! Iterative Prompting là quá trình điều chỉnh câu lệnh nhiều lần dựa trên phản hồi trước đó của AI để dần đạt được kết quả hoàn hảo nhất."
            },
            {
              context: "Simba muốn học cách viết prompt tốt bằng phương pháp 'Few-shot Prompting'.",
              prompt: "Few-shot Prompting nghĩa là gì?",
              options: [
                "Viết câu lệnh thật ngắn chỉ có vài từ.",
                "Cung cấp cho AI một vài ví dụ (mẫu) về đầu vào và đầu ra mong muốn ngay trong prompt để AI bắt chước.",
                "Bắn một phát đạn trúng đích luôn.",
                "Nhờ nhiều người cùng gõ một prompt."
              ],
              correctIndex: 1,
              hints: [
                "Chữ 'few-shot' ám chỉ việc đưa ra một vài mẫu ví dụ làm tiêu chuẩn.",
                "Ví dụ: Simba gõ 'Anh -> Brother; Chị -> Sister; Em -> ...' để AI hiểu quy luật.",
                "Đó là kỹ thuật đưa ví dụ minh họa trực tiếp vào prompt."
              ],
              explanation: "Rất tốt! Few-shot Prompting là kỹ thuật đưa ra một hoặc một vài ví dụ mẫu rõ ràng trong prompt giúp AI nắm bắt phong cách và định dạng câu trả lời một cách chính xác."
            },
            {
              context: "Simba muốn viết prompt hướng dẫn AI giải quyết một bài toán logic phức tạp.",
              prompt: "Kỹ thuật viết prompt nào yêu cầu AI 'hãy suy nghĩ từng bước một' (think step-by-step) để tránh sai sót?",
              options: [
                "Zero-shot Prompting.",
                "Chuỗi suy nghĩ (Chain-of-Thought Prompting).",
                "Viết prompt bằng tiếng Pháp.",
                "Tự động sinh prompt ngẫu nhiên."
              ],
              correctIndex: 1,
              hints: [
                "Yêu cầu AI vạch ra các lập luận tuần tự trước khi chốt đáp án cuối cùng.",
                "Tên của nó dịch từ tiếng Anh có nghĩa là 'Chuỗi tư duy'.",
                "Đó chính là Chain of Thought (CoT)."
              ],
              explanation: "Chuẩn luôn! Chain-of-Thought (CoT) Prompting kích thích AI phân tích logic theo từng bước nhỏ, làm giảm đáng kể các lỗi suy luận sai lầm trong các bài toán phức tạp."
            }
          ]
        },
        {
          id: "model",
          title: "Model",
          description: "Tìm hiểu về mô hình AI - bộ não nhân tạo đằng sau các ứng dụng thông minh.",
          questions: [
            {
              context: "Simba nghe mọi người nhắc nhiều đến từ 'Mô hình AI' (AI Model).",
              prompt: "Bạn hãy giải thích giúp Simba bản chất của một 'Mô hình AI' là gì?",
              options: [
                "Một người mẫu robot biểu diễn thời trang công nghệ.",
                "Một chương trình máy tính toán học đã được học cách nhận diện mẫu (patterns) hoặc đưa ra dự đoán dựa trên một tập dữ liệu huấn luyện.",
                "Một chiếc máy tính siêu to khổng lồ đặt dưới lòng đất.",
                "Một mô hình lắp ráp đồ chơi bằng nhựa."
              ],
              correctIndex: 1,
              hints: [
                "Nó là kết quả của quá trình huấn luyện toán học trên máy tính.",
                "Nó nhận dữ liệu vào, tính toán dựa trên các công thức phức tạp và đưa ra kết quả dự đoán.",
                "Đó là một chương trình toán học nhận diện quy luật."
              ],
              explanation: "Chính xác! Mô hình AI (AI Model) thực chất là một thuật toán toán học đã qua quá trình huấn luyện (training) trên dữ liệu để tự động nhận biết quy luật và giải quyết các bài toán cụ thể."
            },
            {
              context: "Simba muốn huấn luyện một mô hình AI có khả năng phân biệt ảnh sư tử và ảnh hổ.",
              prompt: "Bước đầu tiên và quan trọng nhất Simba cần chuẩn bị là gì?",
              options: [
                "Mua một chiếc máy ảnh đắt tiền nhất.",
                "Thu thập một tập dữ liệu gồm hàng ngàn bức ảnh sư tử và hổ đã được dán nhãn phân loại rõ ràng (Dataset).",
                "Đặt tên cho mô hình AI thật ngầu.",
                "Học thuộc lòng bảng cửu chương."
              ],
              correctIndex: 1,
              hints: [
                "AI không tự nhiên thông minh, nó cần rất nhiều ví dụ thực tế để học hỏi.",
                "Tập hợp các bức ảnh ví dụ này được gọi là dữ liệu huấn luyện.",
                "Đó chính là tập dữ liệu (Dataset)."
              ],
              explanation: "Đúng vậy! Dữ liệu (Dataset) là thức ăn của AI. Không có tập dữ liệu chất lượng cao và được dán nhãn chính xác, mô hình AI không thể học cách phân loại đúng."
            },
            {
              context: "Trong quá trình học, mô hình AI của Simba tự điều chỉnh các con số bên trong thuật toán để giảm thiểu sai sót.",
              prompt: "Các con số có khả năng điều chỉnh, đại diện cho kiến thức mà mô hình tích lũy được gọi là gì?",
              options: [
                "Mã nguồn (Source code).",
                "Trọng số (Weights / Parameters).",
                "Dòng lệnh hệ thống.",
                "Điểm kinh nghiệm (XP)."
              ],
              correctIndex: 1,
              hints: [
                "Khi AI học từ lỗi sai, nó sẽ vặn các 'nút tinh chỉnh' bên trong mạng thần kinh để lần sau đoán chuẩn hơn.",
                "Số lượng các con số này ở mô hình lớn có thể lên tới hàng trăm tỷ con số.",
                "Chúng được gọi là các Trọng số hoặc Tham số (Weights/Parameters)."
              ],
              explanation: "Rất chính xác! Trọng số (Weights) là các giá trị số học bên trong mô hình AI. Quá trình học (huấn luyện) thực chất là việc đi tìm bộ trọng số tối ưu nhất để giải quyết vấn đề."
            },
            {
              context: "Mô hình AI của Simba đoán sai hình ảnh một con mèo là con chó.",
              prompt: "Hệ thống sẽ làm gì để giúp mô hình sửa sai trong quá trình huấn luyện?",
              options: [
                "Phạt mô hình bằng cách tắt nguồn máy tính.",
                "Tính toán độ lệch (Loss) và truyền ngược lại thông tin lỗi để cập nhật trọng số (Backpropagation).",
                "Xóa mô hình đi cài lại từ đầu.",
                "Nhờ con người sửa thủ công bức ảnh đó thành chó."
              ],
              correctIndex: 1,
              hints: [
                "Cần một cơ chế toán học để đo lường mức độ 'tệ' của câu trả lời.",
                "Sau đó, lỗi này được đẩy ngược từ đầu ra về đầu vào để tinh chỉnh các trọng số.",
                "Quá trình này gọi là Lan truyền ngược (Backpropagation) dựa trên hàm mất mát."
              ],
              explanation: "Chuẩn luôn! Thuật toán Lan truyền ngược (Backpropagation) giúp tính toán mức độ sai lệch và truyền tín hiệu lỗi ngược lại qua mạng thần kinh để cập nhật các trọng số."
            },
            {
              context: "Simba huấn luyện mô hình nhận diện động vật quá kỹ trên 10 bức ảnh sư tử của mình, đến nỗi khi đưa bức ảnh sư tử thứ 11 (hơi khác một chút) vào thì AI không nhận ra.",
              prompt: "Hiện tượng mô hình học vẹt quá mức trên dữ liệu huấn luyện và mất khả năng tổng quát hóa dữ liệu mới gọi là gì?",
              options: [
                "Quá khớp (Overfitting).",
                "Thiếu khớp (Underfitting).",
                "AI bị mất trí nhớ.",
                "Lập trình sai cú pháp."
              ],
              correctIndex: 0,
              hints: [
                "Mô hình học quá chi tiết các đặc điểm nhiễu của tập dữ liệu nhỏ mà không nắm được quy luật chung.",
                "Từ tiếng Anh tương ứng bắt đầu bằng chữ 'O'.",
                "Hiện tượng này gọi là Overfitting (Quá khớp)."
              ],
              explanation: "Chính xác! Overfitting (Quá khớp) xảy ra khi mô hình quá khớp với dữ liệu huấn luyện (học vẹt), khiến nó hoạt động rất tốt trên dữ liệu cũ nhưng cực kỳ kém trên dữ liệu thực tế mới."
            },
            {
              context: "Simba muốn dùng một mô hình AI để nhận diện giọng nói và chuyển thành chữ viết.",
              prompt: "Mô hình này thuộc loại mô hình AI nào dưới đây?",
              options: [
                "Mô hình tạo ảnh (Image Generation Model).",
                "Mô hình nhận diện giọng nói (Speech-to-Text Model).",
                "Mô hình ngôn ngữ lớn (LLM).",
                "Mô hình phân tích tài chính."
              ],
              correctIndex: 1,
              hints: [
                "Đầu vào là âm thanh giọng nói (speech) và đầu ra là văn bản chữ viết (text).",
                "Nó dịch trực tiếp từ âm thanh sang chữ.",
                "Đó là Speech-to-Text."
              ],
              explanation: "Đúng vậy! Mô hình Speech-to-Text chuyên chuyển đổi tín hiệu âm thanh ngôn ngữ nói thành văn bản viết."
            },
            {
              context: "Simba thắc mắc tại sao mô hình GPT-4 hay Gemini lại được gọi là mô hình nền tảng (Foundation Model).",
              prompt: "Đặc điểm cốt lõi của một 'Mô hình nền tảng' là gì?",
              options: [
                "Nó chỉ làm được đúng một việc duy nhất là dịch thuật.",
                "Nó là mô hình khổng lồ được huấn luyện trên dữ liệu cực lớn, có khả năng thích ứng để giải quyết nhiều nhiệm vụ khác nhau thay vì chỉ một việc chuyên biệt.",
                "Nó là mô hình rẻ tiền nhất.",
                "Nó được chôn dưới nền móng của trung tâm dữ liệu."
              ],
              correctIndex: 1,
              hints: [
                "Nó giống như một người có học vấn nền tảng cực tốt, có thể làm thơ, viết code, giải toán, tóm tắt sách...",
                "Nhiều ứng dụng nhỏ khác có thể được xây dựng dựa trên mô hình này.",
                "Đó là mô hình đa năng được huấn luyện trên quy mô khổng lồ."
              ],
              explanation: "Rất tốt! Mô hình nền tảng (Foundation Model) là các mô hình quy mô cực lớn, có năng lực đa dụng, làm cơ sở để phát triển các ứng dụng AI chuyên sâu hơn."
            },
            {
              context: "Simba chạy thử một mô hình AI nhỏ trực tiếp trên điện thoại của mình mà không cần cắm mạng internet.",
              prompt: "Mô hình này đang được chạy ở chế độ nào?",
              options: [
                "Chạy trên đám mây (Cloud AI).",
                "Chạy trên thiết bị / Cục bộ (On-device AI / Local AI).",
                "Chạy nhờ vệ tinh.",
                "Chạy bằng pin mặt trời."
              ],
              correctIndex: 1,
              hints: [
                "Dữ liệu không được gửi đi đâu cả, chip xử lý của điện thoại tự tính toán trọng số.",
                "Chế độ này giúp bảo mật thông tin tối đa và chạy rất nhanh không cần mạng.",
                "Đó chính là On-device AI (AI trên thiết bị)."
              ],
              explanation: "Chính xác! Chạy AI cục bộ (On-device AI) giúp xử lý dữ liệu ngay trên thiết bị của người dùng, nâng cao tính bảo mật và hoạt động độc lập không cần internet."
            },
            {
              context: "Simba nghe nói có những mô hình AI mã nguồn mở (Open-source) như Llama của Meta.",
              prompt: "Từ 'Mã nguồn mở' (Open-source) trong ngữ cảnh mô hình AI có ý nghĩa gì?",
              options: [
                "Bất kỳ ai cũng có thể xem, tải về và chỉnh sửa bộ trọng số cũng như cấu trúc mô hình hoàn toàn miễn phí.",
                "Mô hình chỉ mở cửa vào ban ngày.",
                "Mô hình chỉ dành riêng cho các lập trình viên Facebook.",
                "Mô hình tự động mở các tệp tin trên máy tính của bạn."
              ],
              correctIndex: 0,
              hints: [
                "Nó đối lập với mã nguồn đóng (như của OpenAI hay Google vốn giữ kín trọng số).",
                "Cộng đồng được tự do sử dụng và tùy biến cho mục đích cá nhân hoặc thương mại.",
                "Mọi người đều có quyền tiếp cận công khai cấu trúc và trọng số."
              ],
              explanation: "Chuẩn xác! Mô hình AI mã nguồn mở cho phép cộng đồng lập trình viên tiếp cận, nghiên cứu, tinh chỉnh (fine-tune) và chạy độc lập trên máy chủ của họ mà không bị phụ thuộc vào nhà cung cấp lớn."
            },
            {
              context: "Simba thắc mắc làm thế nào để đo lường độ chính xác của một mô hình AI sau khi huấn luyện.",
              prompt: "Phương pháp chuẩn nào được sử dụng để đánh giá năng lực của mô hình?",
              options: [
                "Hỏi ý kiến của Sư tử Simba xem Simba thấy thế nào.",
                "Chạy thử mô hình trên một tập dữ liệu thử nghiệm độc lập (Test Set) chưa từng xuất hiện trong quá trình huấn luyện để xem tỷ lệ đoán đúng.",
                "Đếm số dòng code của mô hình.",
                "Để mô hình tự chấm điểm cho mình."
              ],
              correctIndex: 1,
              hints: [
                "Nếu dùng lại chính dữ liệu đã học để kiểm tra, AI sẽ dễ dàng đạt điểm 10 nhờ học vẹt.",
                "Cần một bài kiểm tra với các câu hỏi hoàn toàn mới lạ.",
                "Đó là việc đánh giá trên tập dữ liệu kiểm thử (Test Set)."
              ],
              explanation: "Rất tốt! Sử dụng tập dữ liệu kiểm thử độc lập (Test Set) là nguyên tắc vàng để đánh giá khách quan khả năng tổng quát hóa thông tin thực tế của mô hình AI."
            }
          ]
        },
        {
          id: "aha_moment",
          title: "Aha Moment",
          description: "Khoảnh khắc kỳ diệu khi người dùng nhận ra giá trị thực sự và sức mạnh của sản phẩm.",
          questions: [
            {
              context: "Simba đang thiết kế website và muốn tạo ra trải nghiệm khiến khách hàng gặp được 'Aha Moment' (Khoảnh khắc Aha).",
              prompt: "Thuật ngữ 'Aha Moment' trong thiết kế sản phẩm và trải nghiệm người dùng (UX) nghĩa là gì?",
              options: [
                "Khoảnh khắc người dùng vô tình bấm nhầm nút xóa dữ liệu.",
                "Khoảnh khắc người dùng lần đầu tiên nhận ra giá trị cốt lõi, sự hữu ích của sản phẩm và ồ lên thích thú.",
                "Khoảnh khắc trang web bị sập và hiện lỗi 404.",
                "Tiếng kêu hét của Simba khi bị ngã."
              ],
              correctIndex: 1,
              hints: [
                "Đây là thời điểm người dùng hiểu rõ: 'À, hóa ra cái ứng dụng này giải quyết được vấn đề của mình cực kỳ dễ dàng!'.",
                "Nó tạo ra sự gắn kết cảm xúc mạnh mẽ khiến họ muốn tiếp tục sử dụng sản phẩm.",
                "Đó là khoảnh khắc nhận ra giá trị đột phá của ứng dụng."
              ],
              explanation: "Chính xác! Aha Moment là thời điểm kỳ diệu khi người dùng lần đầu tiên trải nghiệm trực tiếp và thấu hiểu giá trị thực tế mà sản phẩm mang lại cho cuộc sống của họ."
            },
            {
              context: "Simba nhớ lại lần đầu tiên mình sử dụng Google Gemini. Gõ một câu lệnh dịch bài thơ và nhận lại kết quả hay xuất sắc chỉ sau 2 giây. Simba reo lên: 'Wow, đỉnh quá!'.",
              prompt: "Trải nghiệm 'Wow' đó của Simba chính là ví dụ của điều gì?",
              options: [
                "Sự may mắn ngẫu nhiên.",
                "Khoảnh khắc Aha (Aha Moment) đối với sản phẩm AI chat.",
                "Một lỗi hiển thị giao diện.",
                "Khả năng ngoại cảm của con người."
              ],
              correctIndex: 1,
              hints: [
                "Simba đã trực tiếp nhận ra sức mạnh và sự tiện lợi vượt trội của AI so với cách dịch thủ công cũ.",
                "Đây là khoảnh khắc giữ chân Simba trở thành người dùng trung thành.",
                "Đó là trải nghiệm Aha điển hình."
              ],
              explanation: "Đúng vậy! Khoảnh khắc nhận được câu trả lời thông minh cực nhanh từ AI chính là 'Aha Moment' kinh điển giúp các ứng dụng LLM bùng nổ người dùng toàn cầu."
            },
            {
              context: "Simba làm một website giới thiệu bản thân nhưng bắt người dùng phải đăng ký 5 bước phức tạp, xác minh email, nhập số điện thoại rồi mới cho xem nội dung.",
              prompt: "Thiết kế này sẽ gây ảnh hưởng thế nào đến 'Aha Moment' của người dùng?",
              options: [
                "Giúp người dùng nhanh chóng gặp được Aha Moment hơn.",
                "Trở thành rào cản (friction) khiến người dùng nản lòng và rời bỏ trang web trước khi kịp nhận ra giá trị của nó.",
                "Làm tăng tính bảo mật cho trang web nên rất tốt.",
                "Trang web trông sẽ chuyên nghiệp hơn."
              ],
              correctIndex: 1,
              hints: [
                "Đường đến thành công càng nhiều chông gai thì người ta càng dễ bỏ cuộc giữa đường.",
                "Chúng ta nên đưa trải nghiệm cốt lõi đến với người dùng càng sớm càng tốt.",
                "Sự phức tạp tạo ra rào cản (friction) làm trì hoãn khoảnh khắc Aha."
              ],
              explanation: "Rất chính xác! Rào cản (Friction) trong UX như đăng ký phức tạp hay khảo sát quá dài sẽ cản trở người dùng đạt tới Aha Moment, làm tăng tỷ lệ bỏ cuộc (churn rate)."
            },
            {
              context: "Simba muốn tối ưu hóa trang web của mình để người dùng đạt được Aha Moment nhanh nhất có thể.",
              prompt: "Chiến lược thiết kế nào dưới đây là phù hợp nhất?",
              options: [
                "Chèn thêm nhiều hoạt ảnh chạy quảng cáo thật lấp lánh.",
                "Rút ngắn luồng onboarding, cho người dùng trải nghiệm tính năng thú vị nhất ngay lập tức (Time-to-Value tối thiểu).",
                "Tăng độ dài của các bài viết hướng dẫn sử dụng.",
                "Ẩn các nút bấm quan trọng đi để người dùng tự khám phá."
              ],
              correctIndex: 1,
              hints: [
                "Khái niệm Time-to-Value (TTV) là thời gian từ lúc mở ứng dụng đến khi nhận được giá trị đầu tiên.",
                "TTV càng ngắn, trải nghiệm người dùng càng thỏa mãn và Aha Moment đến càng nhanh.",
                "Tập trung đưa tính năng cốt lõi lên hàng đầu."
              ],
              explanation: "Chuẩn luôn! Giảm thiểu Time-to-Value (TTV) bằng cách cho người dùng trải nghiệm ngay giá trị cốt lõi là cách tốt nhất để kích hoạt Aha Moment."
            },
            {
              context: "Simba thiết kế một công cụ AI tạo thiệp chúc mừng sinh nhật tự động.",
              prompt: "Trải nghiệm nào dưới đây sẽ kích hoạt Aha Moment tốt nhất cho học sinh trải nghiệm công cụ này?",
              options: [
                "Bắt học sinh đọc tài liệu hướng dẫn sử dụng dài 20 trang.",
                "Chỉ cần nhập tên bạn bè -> Bấm nút -> 5 giây sau hiện ra tấm thiệp 3D tuyệt đẹp kèm lời chúc cực hay bằng thơ.",
                "Bắt học sinh tự viết code tạo thiệp.",
                "Hiện thông báo cảm ơn đã truy cập trang web."
              ],
              correctIndex: 1,
              hints: [
                "Giá trị cốt lõi ở đây là: tạo thiệp nhanh, đẹp, tự động.",
                "Luồng tương tác ngắn, đầu ra bất ngờ và chất lượng chính là chìa khóa.",
                "Trải nghiệm nhận sản phẩm ngay sau 1 cú click chuột."
              ],
              explanation: "Chính xác! Nhìn thấy thành quả đẹp mắt ngay lập tức chỉ với vài thao tác đơn giản chính là chất xúc tác cực mạnh tạo nên Aha Moment."
            },
            {
              context: "Khi tạo app, làm sao Simba xác định được người dùng của mình có thực sự trải nghiệm được Aha Moment hay không?",
              prompt: "Phương pháp nghiên cứu nào giúp phát hiện điều này?",
              options: [
                "Tự suy đoán trong đầu.",
                "Quan sát hành vi thực tế qua phỏng vấn người dùng (User Interview) và phân tích dữ liệu xem họ có quay lại sử dụng tính năng đó nhiều lần không (Retention rate).",
                "Đếm số lượt truy cập trang chủ.",
                "Kiểm tra xem code có chạy lỗi không."
              ],
              correctIndex: 1,
              hints: [
                "Chỉ đếm lượt xem trang chủ là chưa đủ vì họ có thể vào rồi ra ngay.",
                "Cần xem họ có thực sự 'sử dụng lại' và cảm thấy thích thú thông qua phản hồi trực tiếp hay không.",
                "Phân tích dữ liệu quay lại (Retention) và khảo sát ý kiến người dùng."
              ],
              explanation: "Rất tốt! Phân tích hành vi quay lại (retention) và phỏng vấn trực tiếp giúp nhà phát hiện kiểm chứng xem thiết kế có thực sự tạo ra Aha Moment hay không."
            },
            {
              context: "Simba thiết kế giao diện Canva-like cho phép các bé tự thiết kế web. Khi vừa mở app, hệ thống hiển thị ngay một bộ các trang web mẫu siêu đẹp để các bé chọn và sửa đổi.",
              prompt: "Thiết kế này giúp kích hoạt Aha Moment bằng cách tránh vấn đề gì?",
              options: [
                "Tránh lỗi kết nối mạng.",
                "Tránh hội chứng 'trang giấy trắng' (Cold Start / Blank Canvas) khiến người dùng bối rối không biết bắt đầu từ đâu.",
                "Tránh việc học sinh phải đóng tiền học phí.",
                "Tránh việc máy tính bị hết pin."
              ],
              correctIndex: 1,
              hints: [
                "Khi đối mặt với một màn hình trống rỗng hoàn toàn, người ta thường không biết phải làm gì đầu tiên.",
                "Các mẫu (templates) có sẵn giúp người dùng có điểm tựa để sáng tạo ngay.",
                "Nó giải quyết vấn đề khởi đầu lạnh (Cold Start)."
              ],
              explanation: "Chính xác! Cung cấp các mẫu thiết kế sẵn (Templates) giúp giải quyết vấn đề 'Khởi đầu lạnh' (Cold Start), giúp người dùng bắt tay vào làm và đạt tới Aha Moment cực nhanh."
            },
            {
              context: "Simba nhận thấy tính năng 'Tự động lưu bài viết' (Auto-save) của phần mềm soạn thảo hoạt động cực kỳ mượt mà ngay khi mất điện.",
              prompt: "Aha Moment ở đây đến từ yếu tố nào của sản phẩm?",
              options: [
                "Sự hoa mỹ trong giao diện.",
                "Sự tin cậy và khả năng giải quyết nỗi sợ mất dữ liệu của người dùng một cách âm thầm hiệu quả.",
                "Màu sắc của nút lưu bài.",
                "Sự đắt đỏ của phần mềm."
              ],
              correctIndex: 1,
              hints: [
                "Một tính năng không cần phô trương nhưng xuất hiện đúng lúc cứu nguy cho người dùng.",
                "Nó mang lại cảm giác an tâm tuyệt đối.",
                "Đó là giá trị thực dụng giải quyết nỗi đau (pain point) của người dùng."
              ],
              explanation: "Rất tốt! Đôi khi Aha Moment không đến từ đồ họa lấp lánh mà đến từ việc giải quyết triệt để một nỗi đau (Pain Point) chí mạng của người dùng một cách đáng tin cậy."
            },
            {
              context: "Simba muốn giới thiệu tính năng AI dịch thuật mới trên website học tập.",
              prompt: "Để tạo Aha Moment, Simba nên đặt tính năng này ở đâu trên trang chủ?",
              options: [
                "Đặt sâu bên trong menu cài đặt tài khoản nâng cao.",
                "Đặt ngay một ô nhập chữ thử nghiệm nổi bật ở đầu trang chủ kèm nút 'Thử dịch ngay với AI'.",
                "Ẩn đi và bắt người dùng phải chia sẻ trang web lên Facebook mới hiện ra.",
                "Gửi link qua email sau 2 ngày."
              ],
              correctIndex: 1,
              hints: [
                "Đừng bắt người dùng đi tìm kiếm kho báu.",
                "Hãy phơi bày tính năng đỉnh nhất ra trước mắt họ.",
                "Vị trí nổi bật, dễ tiếp cận nhất trên màn hình chính."
              ],
              explanation: "Chuẩn luôn! Đặt tính năng cốt lõi ở vị trí dễ nhìn thấy nhất giúp giảm thiểu thời gian tìm kiếm, tăng cơ hội người dùng trải nghiệm được Aha Moment ngay lần đầu truy cập."
            },
            {
              context: "Học sinh sử dụng website Sutucon của Simba gõ code HTML và thấy trang web preview bên phải thay đổi hình ảnh động ngay lập tức.",
              prompt: "Tại sao tương tác này lại tạo ra Aha Moment mạnh mẽ cho học sinh học code?",
              options: [
                "Vì nó bắt học sinh phải tư duy nhiều.",
                "Vì nó cung cấp phản hồi tức thì (Instant Feedback), giúp học sinh thấy ngay kết quả hành động của mình liên quan trực tiếp đến dòng code vừa viết.",
                "Vì nó làm cho máy tính chạy nóng lên.",
                "Vì nó có màu sắc sặc sỡ."
              ],
              correctIndex: 1,
              hints: [
                "Học sinh không phải đợi tải lại trang hay gửi file cho thầy giáo chấm mới biết đúng hay sai.",
                "Sự kết nối giữa 'gõ chữ' và 'giao diện thay đổi' diễn ra trong chớp mắt.",
                "Đó chính là sức mạnh của Phản hồi tức thì (Instant Feedback)."
              ],
              explanation: "Rất xuất sắc! Phản hồi tức thì (Instant Feedback) là một trong những cơ chế tạo ra Aha Moment mạnh mẽ nhất trong giáo dục STEM, giúp kích thích trực giác và tinh thần tự khám phá của học sinh."
            }
          ]
        }
      ]
    },
    {
      id: "unit3",
      title: "Unit 3: Tạo website giới thiệu gia đình",
      concepts: [
        {
          id: "llm",
          title: "LLM",
          description: "Tìm hiểu về Mô hình ngôn ngữ lớn - cội nguồn sức mạnh trí tuệ của AI dạng chatbot.",
          questions: [
            {
              context: "Simba muốn tìm hiểu tên viết tắt 'LLM' thực chất nghĩa là gì.",
              prompt: "LLM là viết tắt của cụm từ tiếng Anh nào?",
              options: [
                "Little Language Machine (Cỗ máy ngôn ngữ nhỏ).",
                "Large Language Model (Mô hình ngôn ngữ lớn).",
                "Local Logical Model (Mô hình logic cục bộ).",
                "Lovely Lion Mascot (Linh vật sư tử đáng yêu)."
              ],
              correctIndex: 1,
              hints: [
                "Từ đầu tiên nghĩa là 'Lớn' (Large).",
                "Từ thứ hai nghĩa là 'Ngôn ngữ' (Language).",
                "Đó chính là Large Language Model."
              ],
              explanation: "Chính xác! LLM là viết tắt của Large Language Model (Mô hình ngôn ngữ lớn) - loại mô hình AI chuyên xử lý văn bản quy mô cực lớn."
            },
            {
              context: "Simba hỏi: 'Tại sao lại gọi là mô hình ngôn ngữ LỚN? Nó lớn ở chỗ nào?'.",
              prompt: "Yếu tố nào dưới đây làm nên cái tên 'Lớn' của LLM?",
              options: [
                "Kích thước vật lý của ổ cứng chứa nó rất to nặng.",
                "Quy mô dữ liệu huấn luyện khổng lồ và số lượng hàng tỷ tham số/trọng số (parameters) bên trong mô hình.",
                "Nó chỉ trả về những câu trả lời viết bằng chữ in hoa cỡ lớn.",
                "Nó chỉ chạy được trên các màn hình máy tính cỡ lớn."
              ],
              correctIndex: 1,
              hints: [
                "Lớn ở đây không phải là kích thước cân nặng của máy tính.",
                "Nó liên quan đến số lượng tham số toán học (parameters) bên trong mạng thần kinh ảo.",
                "Đó là số lượng tham số khổng lồ (hàng tỷ đến hàng ngàn tỷ)."
              ],
              explanation: "Đúng vậy! 'Lớn' thể hiện ở quy mô của mạng nơ-ron nhân tạo với hàng trăm tỷ tham số toán học cùng lượng dữ liệu văn bản học tập khổng lồ từ internet."
            },
            {
              context: "Simba thắc mắc cách một LLM hoạt động để viết ra các câu văn trôi chảy.",
              prompt: "Nguyên lý cơ bản nhất đằng sau việc tạo chữ của LLM là gì?",
              options: [
                "Nó chép nguyên văn các câu có sẵn trong sách giáo khoa ra.",
                "Dựa trên các từ đã viết trước đó, nó tính toán xác suất và dự đoán từ tiếp theo (Next Token Prediction) phù hợp nhất.",
                "Nó có một nhà văn ảo đang suy nghĩ và gõ phím bên trong.",
                "Nó dịch từ mã nhị phân 0 và 1 một cách ngẫu nhiên."
              ],
              correctIndex: 1,
              hints: [
                "AI giống như một trò chơi nối chữ siêu thông minh.",
                "Nó tính xem sau từ 'Học sinh' thì từ nào (như 'học', 'đi', 'ngoan'...) có khả năng xuất hiện cao nhất dựa trên ngữ cảnh.",
                "Đó là nguyên lý Dự đoán từ tiếp theo (Next Token Prediction)."
              ],
              explanation: "Rất chính xác! Về bản chất toán học, LLM hoạt động bằng cách liên tục dự đoán từ (hoặc token) tiếp theo có xác suất xuất hiện cao nhất dựa trên toàn bộ các từ đã đi trước đó trong câu."
            },
            {
              context: "Trong LLM, các văn bản đầu vào được chia nhỏ thành các đơn vị cơ bản trước khi đưa vào mạng thần kinh để xử lý.",
              prompt: "Các đơn vị chữ nhỏ này được gọi là gì?",
              options: [
                "Bảng chữ cái (Alphabets).",
                "Tokens (Mẩu từ / Đơn vị từ).",
                "Bytes",
                "Pixels"
              ],
              correctIndex: 1,
              hints: [
                "Một từ tiếng Việt có thể được chia thành 1 hoặc nhiều đơn vị này.",
                "Từ này bắt đầu bằng chữ 'T' và kết thúc bằng chữ 's'.",
                "Đó chính là các Tokens."
              ],
              explanation: "Chuẩn xác! Tokens là các mảnh từ hoặc cụm ký tự mà LLM sử dụng để xử lý ngôn ngữ. Một từ có thể gồm một hoặc nhiều tokens tùy thuộc vào cách phân tách (tokenization) của hệ thống."
            },
            {
              context: "Simba hỏi LLM về một sự kiện lịch sử không có thật. Thật ngạc nhiên, LLM vẫn tự tin bịa ra một câu chuyện vô cùng logic và trôi chảy như thật.",
              prompt: "Hiện tượng AI tự tin bịa đặt thông tin sai lệch này được gọi là gì?",
              options: [
                "Sự sáng tạo vô hạn.",
                "Sự ảo tưởng / Ảo giác AI (Hallucination).",
                "Lỗi mất kết nối máy chủ.",
                "AI đang nói đùa với Simba."
              ],
              correctIndex: 1,
              hints: [
                "AI hoạt động bằng xác suất từ ngữ chứ không phải bằng sự thật tuyệt đối.",
                "Nó cố gắng ghép nối từ sao cho nghe có vẻ hợp lý nhất ngay cả khi thông tin đó sai hoàn toàn.",
                "Tên tiếng Anh của hiện tượng này là Hallucination (Ảo giác)."
              ],
              explanation: "Chính xác! Ảo giác (Hallucination) là điểm yếu kinh điển của LLM, xảy ra khi mô hình tạo ra các thông tin nghe rất thuyết phục nhưng thực tế hoàn toàn sai lệch hoặc không có thực."
            },
            {
              context: "Simba nghe nói kiến trúc đột phá giúp tạo nên sự bùng nổ của LLM (như ChatGPT, Gemini) bắt đầu từ một phát minh của Google năm 2017.",
              prompt: "Kiến trúc mạng thần kinh mang tính cách mạng này tên là gì?",
              options: [
                "CNN (Mạng nơ-ron tích chập).",
                "Transformer (Kiến trúc biến đổi).",
                "RNN (Mạng nơ-ron hồi quy).",
                "Blockchain"
              ],
              correctIndex: 1,
              hints: [
                "Trùng tên với bộ phim robot biến hình nổi tiếng thế giới.",
                "Kiến trúc này sử dụng cơ chế tự chú ý (Self-Attention) để hiểu ngữ cảnh cực tốt.",
                "Đó chính là kiến trúc Transformer."
              ],
              explanation: "Chuẩn luôn! Kiến trúc Transformer giới thiệu cơ chế Tự chú ý (Self-Attention), cho phép mô hình xử lý song song và hiểu mối quan hệ giữa các từ ở khoảng cách xa trong câu tốt hơn hẳn các công nghệ cũ."
            },
            {
              context: "Simba viết prompt dài 5 trang sách gửi cho Gemini để tóm tắt.",
              prompt: "Giới hạn về lượng thông tin (đầu vào + đầu ra) mà một LLM có thể xử lý trong một lượt gọi được quyết định bởi yếu tố nào?",
              options: [
                "Dung lượng pin của máy tính.",
                "Độ lớn cửa sổ ngữ cảnh (Context Window / Context Length).",
                "Tốc độ gõ phím của Simba.",
                "Độ rộng của màn hình trình duyệt."
              ],
              correctIndex: 1,
              hints: [
                "Mỗi mô hình có một giới hạn tối đa số lượng tokens nó có thể 'nhìn thấy' một lúc.",
                "Cửa sổ này càng lớn, Simba càng đưa được nhiều tài liệu dài vào chat.",
                "Đó chính là độ dài cửa sổ ngữ cảnh (Context Window)."
              ],
              explanation: "Rất tốt! Cửa sổ ngữ cảnh (Context Window) quyết định lượng thông tin tối đa mà LLM có thể 'giữ trong đầu' tại một thời điểm để xử lý và phản hồi một cách chính xác."
            },
            {
              context: "Simba muốn biến một LLM chung chung thành một chatbot chuyên gia trả lời câu hỏi riêng của trường học Sutucon.",
              prompt: "Phương pháp huấn luyện thêm trên tập dữ liệu chuyên biệt nhỏ để điều chỉnh mô hình gọi là gì?",
              options: [
                "Lập trình lại AI từ đầu.",
                "Tinh chỉnh mô hình (Fine-tuning).",
                "Xóa bỏ trọng số cũ.",
                "Chụp ảnh tài liệu gửi cho AI học."
              ],
              correctIndex: 1,
              hints: [
                "Hành động này giống như dạy kèm gia sư thêm cho một học sinh đã học hết phổ thông.",
                "Nó giúp 'tinh chỉnh' các tham số cho phù hợp với lĩnh vực cụ thể.",
                "Đó chính là kỹ thuật Fine-tuning."
              ],
              explanation: "Chính xác! Tinh chỉnh (Fine-tuning) giúp tùy biến mô hình ngôn ngữ lớn đã được huấn luyện sẵn (Pre-trained) thích ứng tốt nhất với các nhiệm vụ hoặc lĩnh vực chuyên sâu cụ thể."
            },
            {
              context: "Để giúp LLM trả lời chính xác thông tin nội bộ mà không cần phải chạy lại quá trình huấn luyện tốn kém, người ta sử dụng kỹ thuật tìm kiếm tài liệu liên quan rồi nhét vào prompt trước khi gửi cho AI.",
              prompt: "Kỹ thuật kết hợp tìm kiếm này viết tắt là gì?",
              options: [
                "RAG (Retrieval-Augmented Generation).",
                "API",
                "SQL",
                "NLP"
              ],
              correctIndex: 0,
              hints: [
                "Kỹ thuật này dịch là 'Thế hệ tăng cường truy xuất'.",
                "Nó tra cứu dữ liệu từ ổ cứng hoặc cơ sở dữ liệu trước, rồi gửi tài liệu tìm được làm ngữ cảnh cho LLM đọc viết câu trả lời.",
                "Từ viết tắt của nó là RAG."
              ],
              explanation: "Rất xuất sắc! RAG (Retrieval-Augmented Generation) giúp mở rộng kiến thức của LLM sang các tài liệu động bên ngoài mà không cần huấn luyện lại mô hình, giảm thiểu hiện tượng ảo giác thông tin."
            },
            {
              context: "Simba nhận ra LLM có thể lập luận và suy nghĩ logic rất tốt nhưng đôi khi gặp khó khăn với các phép tính số học quá lớn.",
              prompt: "Tại sao LLM lại tính toán số học kém hơn các máy tính bỏ túi thông thường?",
              options: [
                "Vì LLM không có chip xử lý toán học.",
                "Vì bản chất LLM là mô hình dự đoán xác xuất ngôn ngữ (chữ viết) chứ không phải cỗ máy tính toán số học logic thuần túy.",
                "Vì LLM không thích các con số.",
                "Vì máy tính bỏ túi sử dụng công nghệ AI tiên tiến hơn."
              ],
              correctIndex: 1,
              hints: [
                "LLM coi các con số như các mẩu chữ (tokens) và đoán số tiếp theo dựa trên thói quen học được.",
                "Nó không thực hiện phép cộng trừ nhân chia bằng mạch logic số học như máy tính Casio.",
                "Đó là do bản chất dự đoán xác suất ngôn từ của mô hình."
              ],
              explanation: "Chuẩn xác! LLM xử lý các con số dưới dạng chuỗi ký tự ngôn ngữ. Để giải quyết điểm yếu này, các hệ thống AI hiện đại thường tích hợp thêm công cụ chạy code (Code Interpreter) hoặc máy tính ngoài để LLM gọi khi cần tính toán số học phức tạp."
            }
          ]
        },
        {
          id: "user_interview",
          title: "User Interview",
          description: "Kỹ năng khảo sát và phỏng vấn người dùng để xây dựng trang web đúng nhu cầu.",
          questions: [
            {
              context: "Simba chuẩn bị làm một trang web giới thiệu gia đình mình cho mọi người xem.",
              prompt: "Trước khi bắt tay vào viết code, tại sao Simba nên thực hiện 'Phỏng vấn người dùng' (User Interview)?",
              options: [
                "Để khoe khoang rằng mình chuẩn bị làm một trang web siêu đẹp.",
                "Để thấu hiểu nhu cầu, mong muốn, thói quen và những khó khăn của đối tượng sẽ truy cập website, từ đó thiết kế giao diện phù hợp nhất.",
                "Để nhờ họ viết code hộ.",
                "Để bán quảng cáo kiếm tiền sớm."
              ],
              correctIndex: 1,
              hints: [
                "Một trang web thành công là trang web giải quyết đúng nhu cầu của người xem.",
                "Nếu bạn tự làm theo ý mình, có thể người dùng sẽ thấy khó dùng hoặc không quan tâm.",
                "Đó chính là quá trình thấu cảm và lấy người dùng làm trung tâm."
              ],
              explanation: "Chính xác! Phỏng vấn người dùng (User Interview) là bước nghiên cứu định tính cốt lõi trong quy trình UX, giúp bạn hiểu rõ người dùng thực sự cần gì và gặp khó khăn gì để thiết kế sản phẩm chính xác."
            },
            {
              context: "Simba phỏng vấn bà ngoại để thiết kế giao diện trang web gia đình.",
              prompt: "Bà ngoại nói mắt bà dạo này hơi mờ. Simba nên rút ra lưu ý thiết kế nào cho website?",
              options: [
                "Sử dụng thật nhiều màu sắc sặc sỡ nhấp nháy cho vui mắt.",
                "Thiết kế font chữ to rõ ràng, độ tương phản cao và bố cục đơn giản dễ điều hướng.",
                "Ẩn hết chữ đi chỉ để lại hình ảnh.",
                "Khuyên bà ngoại không nên dùng website nữa."
              ],
              correctIndex: 1,
              hints: [
                "Người cao tuổi cần sự rõ ràng về mặt chữ nghĩa và các nút bấm lớn dễ bấm trúng.",
                "Tránh các thiết kế quá nhiều chữ nhỏ li ti hoặc màu sắc nhạt nhòa khó nhìn.",
                "Đó là thiết kế tăng khả năng tiếp cận (Accessibility)."
              ],
              explanation: "Đúng vậy! Phản hồi từ bà ngoại chỉ ra tầm quan trọng của thiết kế tiếp cận (Accessibility). Font chữ to, nút bấm lớn và độ tương phản cao là chìa khóa giúp người lớn tuổi sử dụng website dễ dàng."
            },
            {
              context: "Simba muốn hỏi ý kiến bố về các tính năng mong muốn trên trang web gia đình.",
              prompt: "Câu hỏi phỏng vấn nào dưới đây thuộc dạng 'Câu hỏi mở' (Open-ended question) tốt nhất để khai thác thông tin?",
              options: [
                "Bố có thích trang web con làm không? (Có/Không)",
                "Bố thường muốn xem những thông tin gì nhất khi truy cập một trang web gia đình, và tại sao?",
                "Bố muốn trang web màu xanh hay màu đỏ?",
                "Bố có dùng Facebook không ạ?"
              ],
              correctIndex: 1,
              hints: [
                "Tránh các câu hỏi chỉ cần trả lời Có/Không hoặc chọn 1 trong 2 đáp án định sẵn.",
                "Câu hỏi mở khuyến khích người được phỏng vấn chia sẻ câu chuyện, cảm xúc và lý do chi tiết đằng sau hành vi của họ.",
                "Hãy chọn câu hỏi bắt đầu bằng 'Cái gì', 'Như thế nào' hoặc 'Tại sao'."
              ],
              explanation: "Rất tốt! Câu hỏi mở (Open-ended Questions) kích thích người dùng chia sẻ tự do suy nghĩ và câu chuyện của họ, giúp bạn phát hiện ra nhiều nhu cầu ẩn sâu (insights) mà câu hỏi đóng không làm được."
            },
            {
              context: "Khi phỏng vấn mẹ, mẹ nói: 'Mẹ bận lắm, không có thời gian đọc mấy bài viết dài dòng đâu'.",
              prompt: "Insight (sự thật ngầm hiểu) rút ra từ câu nói của mẹ là gì?",
              options: [
                "Mẹ không yêu thích gia đình.",
                "Trang web cần tối ưu hóa để hiển thị thông tin ngắn gọn, dạng thẻ tóm tắt (bullet points) và hình ảnh trực quan giúp đọc nhanh.",
                "Mẹ muốn Simba tự viết nhật ký một mình.",
                "Mẹ thích đọc sách giấy hơn."
              ],
              correctIndex: 1,
              hints: [
                "Sự bận rộn của mẹ yêu cầu thông tin phải được chắt lọc tinh gọn tối đa.",
                "Tránh các khối văn bản dài dằng dặc (walls of text) gây mệt mỏi nhận thức.",
                "Đó là thiết kế nội dung ngắn gọn, dễ quét mắt (scannable content)."
              ],
              explanation: "Chính xác! Insight này nhắc nhở Simba phải thiết kế nội dung dễ đọc lướt (scannable), sử dụng hình ảnh minh họa thay thế cho các bài viết dài dòng để phù hợp với người bận rộn."
            },
            {
              context: "Trong lúc phỏng vấn em gái, Simba thấy em gái liên tục bấm bấm vào một bức ảnh trên màn hình vẽ nháp và hỏi 'Bấm vào đây thì ra cái gì anh?'",
              prompt: "Hành động quan sát hành vi tự nhiên này giúp ích gì cho Simba?",
              options: [
                "Nó chứng tỏ em gái đang nghịch phá.",
                "Giúp nhận ra người dùng có xu hướng coi hình ảnh là một nút bấm tương tác, từ đó nên thiết kế hình ảnh đó thành một liên kết dẫn sang trang chi tiết.",
                "Giúp Simba có cớ để mắng em gái.",
                "Không có ích lợi gì."
              ],
              correctIndex: 1,
              hints: [
                "Đôi khi những gì người dùng làm thực tế còn quan trọng hơn những gì họ nói.",
                "Hành vi bấm vào ảnh thể hiện mong muốn được tương tác sâu hơn tại vị trí đó.",
                "Điều chỉnh thiết kế giao diện phù hợp với kỳ vọng tự nhiên của người dùng."
              ],
              explanation: "Rất chính xác! Quan sát hành vi sử dụng thực tế (User Observation) giúp nhà thiết kế phát hiện ra các kỳ vọng tương tác tự nhiên của người dùng để tối ưu hóa UI/UX."
            },
            {
              context: "Simba phỏng vấn 5 người bạn học cùng lớp về trang web gia đình.",
              prompt: "Tại sao việc phỏng vấn đa dạng đối tượng lại quan trọng?",
              options: [
                "Để có nhiều người khen trang web của Simba đẹp.",
                "Để thu thập được nhiều góc nhìn, thói quen và nhu cầu khác nhau, tránh việc thiết kế trang web bị phiến diện chỉ phục vụ một nhóm người.",
                "Để chia đều tiền mua hosting.",
                "Để rủ các bạn cùng chơi game."
              ],
              correctIndex: 1,
              hints: [
                "Mỗi người (bạn bè, bố mẹ, ông bà) có trình độ công nghệ và mục đích sử dụng web khác nhau.",
                "Tổng hợp ý kiến đa chiều giúp sản phẩm hoàn thiện và thân thiện với số đông.",
                "Đó là sự đa dạng góc nhìn trong nghiên cứu người dùng."
              ],
              explanation: "Đúng vậy! Nghiên cứu đa dạng đối tượng giúp đảm bảo website có trải nghiệm tốt cho mọi nhóm người dùng mục tiêu, tăng tính phổ quát của sản phẩm."
            },
            {
              context: "Khi phỏng vấn, chú hàng xóm nói một câu rất khó chịu: 'Trang web này giao diện trông lộn xộn quá, chú nhìn chẳng hiểu gì cả'.",
              prompt: "Simba nên phản ứng thế nào theo đúng tinh thần của một nhà thiết kế UX chuyên nghiệp?",
              options: [
                "Tức giận và không cho chú hàng xóm xem trang web nữa.",
                "Lắng nghe, ghi nhận ý kiến phản hồi tiêu cực này như một cơ hội quý giá để tìm ra các điểm chưa hợp lý trong bố cục và cải tiến nó.",
                "Giải thích cự cãi lại rằng chú không biết gì về nghệ thuật.",
                "Xóa bỏ hoàn toàn trang web và bỏ học làm web."
              ],
              correctIndex: 1,
              hints: [
                "Mắc lỗi hoặc nhận phản hồi chê bai là một phần thiết yếu của quá trình học tập và phát triển.",
                "Những lời chê thẳng thắn thường chứa đựng các lỗi thiết kế thực tế nhất cần sửa.",
                "Đón nhận phản hồi mang tính xây dựng để cải tiến sản phẩm."
              ],
              explanation: "Chuẩn luôn! Một nhà thiết kế xuất sắc luôn coi các phản hồi tiêu cực (constructive criticism) là nguồn tài nguyên vô giá để phát hiện ra các lỗ hổng trải nghiệm và cải thiện giao diện tốt hơn."
            },
            {
              context: "Simba ghi chép lại toàn bộ các câu trả lời phỏng vấn vào một bảng ghi chú.",
              prompt: "Bước tiếp theo Simba nên làm gì với các ghi chép này trước khi bắt tay vào vẽ wireframe (khung xương web)?",
              options: [
                "Cất ghi chép đi và tự thiết kế theo ý mình.",
                "Phân tích, gom nhóm các ý kiến tương đồng thành các nhóm nhu cầu chính để rút ra tính năng cần làm (sử dụng Empathy Map hoặc Affinity Diagram).",
                "Đốt tờ giấy ghi chép đi cho đỡ lộ thông tin bí mật.",
                "Gửi toàn bộ ghi chép thô cho AI tự quyết định hết."
              ],
              correctIndex: 1,
              hints: [
                "Dữ liệu thô cần được xử lý và phân tích để chuyển hóa thành hành động thiết kế cụ thể.",
                "Việc nhóm các nhu cầu tương tự giúp bạn nhìn rõ bức tranh tổng thể về mong muốn của khách hàng.",
                "Đó là bước Phân tích dữ liệu nghiên cứu người dùng."
              ],
              explanation: "Chính xác! Phân tích và gom nhóm dữ liệu (như dùng Affinity Diagram) giúp chuyển hóa các lời nói của người dùng thành các yêu cầu kỹ thuật và tính năng cụ thể cho trang web."
            },
            {
              context: "Simba thắc mắc có nên phỏng vấn lại người dùng sau khi đã hoàn thành trang web phiên bản chạy thử (Prototype) không.",
              prompt: "Ý kiến nào dưới đây là đúng đắn?",
              options: [
                "Không cần, làm xong rồi phỏng vấn làm gì phí thời gian.",
                "Rất nên, để kiểm chứng xem các thay đổi thiết kế dựa trên phỏng vấn lần trước có thực sự giúp họ sử dụng dễ dàng hơn không (kết thúc vòng lặp phản hồi - Feedback Loop).",
                "Chỉ cần phỏng vấn khi trang web bị lỗi nặng.",
                "Chỉ phỏng vấn lại nếu được trả thêm tiền."
              ],
              correctIndex: 1,
              hints: [
                "Thiết kế là một quá trình cải tiến liên tục (Iterative Design).",
                "Bạn cần xác nhận xem giải pháp của mình đưa ra có thực sự hoạt động tốt trên thực tế hay không.",
                "Đây gọi là bước Kiểm thử tính khả dụng (Usability Testing)."
              ],
              explanation: "Rất tốt! Phỏng vấn và kiểm thử lại trên bản chạy thử (Usability Testing) giúp hoàn thiện vòng lặp phản hồi, đảm bảo sản phẩm cuối cùng đạt chất lượng UX cao nhất."
            },
            {
              context: "Simba muốn lập một danh sách các câu hỏi phỏng vấn trước khi gặp người dùng.",
              prompt: "Nguyên tắc quan trọng nhất khi soạn câu hỏi phỏng vấn là gì?",
              options: [
                "Soạn càng nhiều câu hỏi càng tốt (tầm 100 câu).",
                "Câu hỏi phải ngắn gọn, tập trung vào hành vi/trải nghiệm thực tế của họ trong quá khứ và không mang tính định hướng dẫn dắt câu trả lời.",
                "Sử dụng thật nhiều thuật ngữ kỹ thuật khó để tỏ ra mình giỏi.",
                "Bắt người dùng tự viết câu hỏi."
              ],
              correctIndex: 1,
              hints: [
                "Tránh các câu hỏi kiểu: 'Bố có thấy AI rất tuyệt vời không?' vì nó mang tính ép bố phải khen AI.",
                "Hỏi về thói quen cũ: 'Lần gần nhất bố xem ảnh gia đình là khi nào, và bố xem bằng cách nào?' sẽ mang lại thông tin trung thực nhất.",
                "Đó là nguyên tắc đặt câu hỏi trung lập và dựa trên hành vi thực tế."
              ],
              explanation: "Rất xuất sắc! Nguyên tắc đặt câu hỏi phỏng vấn UX là phải trung lập, không thiên vị, tập trung vào hành vi thực tế trong quá khứ của người dùng để thu được dữ liệu chính xác và chân thực nhất."
            }
          ]
        }
      ]
    }
  ]
};
