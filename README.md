# Pixel Hoppers – Art Preview

Công cụ để xem thử model JSON (bản export) và màu map **trước khi đưa vào game**: xem từng model, xem chúng nằm trong world, và chơi thử một màn ngắn.

Đây là công cụ riêng, không phải game thật: world và màn chơi chỉ là bản đơn giản để xem art.

---

## Bắt đầu nhanh (3 bước)

1. **Giải nén** trước: chuột phải vào file `PH-Art-Preview.zip` → **Extract All…**. Mọi việc (chạy tool, sửa file màu, thêm model) đều làm trong **thư mục đã giải nén**.
   > ⚠ Đừng mở hay sửa file ngay bên trong file zip: Windows chỉ lấy tạm đúng file đó ra một chỗ khác, nên tool không chạy và file bạn sửa **không bao giờ hiện** trên tool.
2. Nháy đúp **`Start.bat`**. Một cửa sổ đen hiện ra, rồi trình duyệt tự mở trang xem.
3. Xem xong thì **đóng cửa sổ đen** để tắt.

> Windows có thể hỏi "Windows protected your PC": bấm **More info** → **Run anyway**.
> Không cần cài gì thêm. Nên dùng **Chrome** hoặc **Edge**.

Trang **tự cập nhật** mỗi khi bạn thêm, sửa hoặc xoá file, nên không cần bấm tải lại.

---

## Màn hình có gì

```
[Bộ map ▼] [Nhân vật ▼] [Màu map ▼]   [Xem model] [Trong world] [Chạy thử] [Chọn nhân vật] [Tải lại]
                                                   43 file · 0 lỗi · 0 cần xem
```

| Phần | Dùng để |
|------|---------|
| **Bộ map** | Chọn bộ asset muốn xem (mỗi thư mục trong `assets` là một bộ) |
| **Nhân vật** | Chọn nhân vật để chạy thử |
| **Màu map** | Chọn màu nền, màu trời và ánh sáng (xem phần [Làm màu map](#việc-2-làm-màu-map)) |
| **Xem model** | Xem từng model riêng: kích thước, số tam giác, lỗi nếu có |
| **Trong world** | Xem các model đặt trong world giống game (khung vuông như màn hình kính) |
| **Chạy thử** | Chơi một màn ngắn để xem model khi đang chạy |
| **Chọn nhân vật** | Xem các nhân vật trên carousel giống màn chọn nhân vật của game (cùng góc nghiêng, cỡ, khoảng cách và bệ). Tick **Mọi bộ map** để xếp nhân vật của tất cả các bộ cạnh nhau. Tick **Kiểu bị khóa** để xem nhân vật chưa mở khóa như trong game: một màu xám, có ổ khóa dưới bệ (nhân vật đang chọn, bệ vàng, luôn là đã mở) |
| Dòng chữ nhỏ bên phải | Tổng số file, số file **lỗi** và số file **cần xem** |

**Điều khiển**

| Tab | Chuột / phím |
|-----|--------------|
| Xem model | Kéo chuột: xoay model · Lăn chuột: zoom |
| Trong world | Kéo chuột lên / xuống: đi dọc world · Lăn chuột: zoom |
| Chạy thử | Phím mũi tên hoặc **W A S D**: nhảy · Thua thì bấm **Enter** hoặc **Space** để chơi lại |
| Chọn nhân vật | **← →** (hoặc **A D**), bấm hai bên màn hình hoặc kéo ngang: đổi nhân vật · **Enter** / **Space** hoặc bấm giữa: chọn nhân vật đó (bệ vàng; Trong world và Chạy thử dùng nhân vật này) |

---

## Việc 1: Xem model mới

1. Vào thư mục `assets`, tạo một thư mục cho bộ map, ví dụ `assets/TuyetDem/`.
2. Bỏ các file export vào đó, đặt tên theo mẫu **`PH-<Bộ map>-<Loại>-<Tên>.json`** (bảng bên dưới).
3. Trên trang, chọn bộ map đó ở ô **Bộ map**.
4. Xem tab **Xem model** trước: file có chấm **đỏ** hay **vàng** thì bấm vào để đọc lỗi.
5. Sang **Trong world** và **Chạy thử** để xem tổng thể.

```
assets/
  Everyday/        <- bộ mẫu có sẵn, xem để tham khảo
  Winter/
  TuyetDem/        <- bộ map mới của bạn
    PH-TuyetDem-Car-Sled.json
    PH-TuyetDem-Char-Penguin.json
    ...
```

### Đặt tên file

Trang dựa vào **Loại** và **Tên** trong tên file để biết đặt model vào đâu. `X` là tên bộ map.

| Tên file | Là gì trong world |
|----------|-------------------|
| `PH-X-Char-<Tên>.json` | **Nhân vật**. Chọn ở ô "Nhân vật" |
| `PH-X-Car-<Tên>.json` | Xe con trên đường (được nhiều file) |
| `PH-X-Car-Police.json` | Xe cảnh sát *(không bắt buộc)* |
| `PH-X-Truck-<Tên>.json` | Xe tải (được nhiều file) |
| `PH-X-Train-Engine.json` | Đầu tàu |
| `PH-X-Train-Coach.json` | Toa tàu |
| `PH-X-River-Log2.json`, `Log3`, `Log4` | Khúc gỗ trôi sông, dài 2, 3, 4 ô |
| `PH-X-River-Pad.json` | Lá sen |
| `PH-X-Ground-Water-Wave.json` | Sóng trên mặt nước |
| `PH-X-Ground-Grass.json`, `Ground-GrassAlt` | **Ô cỏ** 1 × 1 ô (mặt cỏ, đất bên dưới, cỏ / lá rải trên mặt) *(không bắt buộc: không có thì world dùng ô cỏ trơn)*. Hai loại xen kẽ nhau như bàn cờ; chỉ khoảng 1/5 số ô có cỏ / lá rải trên mặt, các ô khác chỉ có mặt cỏ và đất; ô `GrassAlt` (hoặc `Grass` nếu không có `GrassAlt`) tô phần `g1` bằng màu `g2`. Đọc được cả file Blender thô (objects / vertices / faces): màu lấy theo tên object (`..._g1`, `_g3`, `_dirt`, `_LeafYel`, `_LeafRed`, `_LeafOrg`), nên đổi "Màu map" là ô cỏ đổi màu theo |
| `PH-X-Prop-Tree.json`, `Prop-Pine`, `Prop-DecorTree`… | **Cây** chặn đường. Tên có chữ *Tree*, *Pine* hoặc *Fir*; được nhiều loại |
| `PH-X-Prop-Seesaw.json` | Bập bênh chặn đường *(không bắt buộc)* |
| `PH-X-Prop-StreetLamp.json` | Đèn đường ở mép bãi cỏ *(không bắt buộc)* |
| `PH-X-Prop-<Tên>--<Nhân vật>.json` | **Đồ riêng của một nhân vật**. Lúc chạy thử chỉ hiện khi chọn nhân vật đó; tab "Trong world" hiện đồ của mọi nhân vật trong bộ. Ví dụ `PH-Winter-Prop-Snowman--SantaClaus.json`. Tên sau `--` phải trùng tên trong `Char-<Tên>` |
| `PH-X-Prop-<Tên khác>.json` | Đồ trang trí bên ngoài bàn chơi |
| `PH-X-Signal-<Tên>.json` | Biển báo chắn tàu cạnh đường ray |
| `PH-X-Colors.json` | Màu riêng của bộ map (xem [Làm màu map](#việc-2-làm-màu-map)) |

Thiếu file nào thì world đặt một **khối màu tạm** vào chỗ đó. Riêng xe cảnh sát, bập bênh và đèn đường thì thiếu cũng được: world chỉ không có món đó, giống trong game.

### Quy ước khi vẽ model

- **1 đơn vị = 1 ô.** Bàn chơi rộng 9 ô.
- **Đáy model:**
  - Xe, tàu, nhân vật: đáy ở **y = 0**.
  - Đồ đặt trên cỏ (cây, bập bênh, đèn đường, đồ trang trí, đồ riêng nhân vật): đáy ở **y = 0.3** (mặt cỏ cao 0.3).
  - Khúc gỗ, lá sen, sóng: ở mặt nước, khoảng **y = 0**, được chìm một chút.
- **Hướng:**
  - Xe, tàu, khúc gỗ nằm dọc trục **x**, đầu xe hướng **+x** (game tự lật khi xe chạy chiều ngược lại).
  - Nhân vật quay mặt về **−z**.
- Trong tab Xem model có lưới 1 ô và hai mũi tên: **đỏ** = +x (đầu xe), **xanh** = −z (mặt nhân vật).

### Chấm màu cạnh tên file

| Chấm | Ý nghĩa |
|------|---------|
| 🟢 Xanh lá | Ổn |
| 🟡 Vàng – cần xem | Vẫn vẽ được nhưng nên kiểm tra: đáy model sai độ cao, xe nằm sai trục, khúc gỗ dài sai số ô, quá nhiều tam giác… |
| 🔴 Đỏ – lỗi | Không vẽ được: JSON hỏng hoặc thiếu dữ liệu |
| ⚪ Xám | Chưa có file này |

Bấm vào tên file để xem lỗi cụ thể ở khung bên phải.

---

## Việc 2: Làm màu map

Màu map gồm: màu cỏ, đường, nước, đường ray, **màu trời** và **ánh sáng**.

Màu của một bộ map nằm trong **file màu của bộ map đó**: `assets/<Bộ map>/PH-<Bộ map>-Colors.json` (ví dụ `assets/Everyday/PH-Everyday-Colors.json`). Đây cũng là file game đọc.

Thư mục `Mau-Map-San-Co` có màu của **các map đang có trong game** (Day, Night, Autumn, Winter, Royal, Halloween…) để tham khảo, so sánh và chép làm điểm bắt đầu. **Đừng sửa** các file trong đó.

### Các bước

1. Vào thư mục bộ map, ví dụ `assets/TuyetDem/`.
2. Nếu chưa có file màu: chép một file trong `Mau-Map-San-Co` (map gần giống nhất) vào đó, đổi tên thành **`PH-<Bộ map>-Colors.json`**, ví dụ `PH-TuyetDem-Colors.json`.
3. Trên trang, chọn bộ map đó ở ô **Bộ map**, và để ô **Màu map** ở **"Theo bộ map (Colors.json trong assets)"**.
4. Mở file màu bằng **Notepad** (hoặc VS Code), sửa màu, **lưu lại**. Sau 1–2 giây trang tự đổi theo.
5. Mở tab **Trong world** hoặc **Chạy thử** để xem màu cùng với model.

Ô **Màu map** có 2 lựa chọn:

- **Theo bộ map (Colors.json trong assets):** dùng file màu nằm trong thư mục bộ map. Bộ map chưa có file màu, hoặc file thiếu mục nào, thì dùng màu map ngày thường cho phần thiếu.
- **Màu map sẵn có:** tạm thay bằng màu một map đang có trong game (chỉ để xem, không đổi file nào). Có ghi kèm tên nhân vật dùng map đó và chữ "(đêm)" với map đêm.

Mẹo: chọn bộ map nào có tên trùng một map trong game (ví dụ `Winter`) mà bộ đó chưa có file màu riêng, thì trang tự chọn màu sẵn có của map đó.

### File màu trông như thế này

```json
{
  "g1": "#82d45c",
  "g2": "#74c451",
  "g3": "#5aa83d",
  "dirt": "#8a6a45",
  "road": "#4b505d",
  "line": "#ecead8",
  "water": "#3fa7d6",
  "wave": "#8fd8f2",
  "ballast": "#948a7c",
  "sleeper": "#6c503b",
  "rail": "#cfd4dc",
  "sky": "#6fbf52",
  "ambient": "#ffffff",
  "ambientIntensity": 0.5,
  "sun": "#ffffff",
  "sunIntensity": 0.68
}
```

| Mục | Là gì |
|-----|-------|
| `g1`, `g2` | Hai màu cỏ xen kẽ kiểu bàn cờ |
| `g3`, `dirt` | Màu cỏ / đất phụ (game dùng cho chi tiết) |
| `road`, `line` | Mặt đường, vạch kẻ đường |
| `water`, `wave` | Mặt nước, sóng |
| `ballast`, `sleeper`, `rail` | Nền đá đường ray, thanh tà vẹt, thanh ray |
| `sky` | Màu trời (nền phía sau world) |
| `ambient` + `ambientIntensity` | Ánh sáng chung, chiếu đều mọi mặt: màu và độ mạnh |
| `sun` + `sunIntensity` | Ánh nắng chiếu xiên, tạo mặt sáng / mặt tối: màu và độ mạnh |

**Quy tắc viết:**

- Màu viết dạng **`"#rrggbb"`**, có dấu `#` và nằm trong ngoặc kép, ví dụ `"#46b060"`. Lấy mã màu từ Photoshop / Figma.
- `ambientIntensity`, `sunIntensity` là **số, không có ngoặc kép**, từ 0 đến 3.
  Map ngày thường: `0.5` và `0.68`. Map đêm: khoảng `0.3`–`0.4`.
- Mỗi dòng kết thúc bằng **dấu phẩy**, trừ dòng cuối cùng.
- Mục nào bỏ trống hoặc viết sai thì dùng màu của map ngày thường.

Viết sai thì trang báo ngay: trong tab **Xem model**, file màu có chấm **đỏ** hoặc **vàng**; bấm vào để xem sai ở mục nào.

### Đưa màu vào game

- Gửi file `PH-<Bộ map>-Colors.json` cùng các model của bộ map cho bên dev.
- **Lưu ý:** hiện game chỉ đọc **màu nền** (cỏ, đường, nước, ray) từ file màu của bộ map. **Màu trời và ánh sáng** chỉ xem trước được ở đây; bên dev sẽ lấy từ file này để đưa vào game.

---

## Đưa lên web (deploy)

Trên web không có `server.ps1`, nên trang đọc danh sách file từ **`list.json`** (cùng nội dung với `/list` của server). Trang tự chọn: chạy bằng `Start.bat` thì dùng `/list`, trên web thì dùng `list.json`.

- **Netlify / Vercel:** trỏ vào thư mục này là xong — `netlify.toml` / `vercel.json` đã đặt build command `node build-list.mjs`, thư mục publish là `.`.
- **GitHub Pages:** push lên nhánh `main`, vào *Settings → Pages → Source: GitHub Actions*. Workflow `.github/workflows/pages.yml` tự tạo `list.json` rồi deploy.
- **Host tĩnh bất kỳ (upload tay):** chạy `node build-list.mjs` (hoặc `build-list.ps1` nếu không có Node) **mỗi khi thêm/xoá file** trong `assets` hoặc `Mau-Map-San-Co`, rồi upload cả thư mục.

Trên bản web, trang kiểm tra lại `list.json` khoảng 30 giây một lần, nên deploy bản mới thì trang đang mở tự cập nhật.

---

## Gặp vấn đề?

| Vấn đề | Cách xử lý |
|--------|------------|
| Nháy đúp Start.bat không thấy gì, hoặc báo "mở từ bên trong file .zip" | Chưa giải nén: chuột phải file zip → **Extract All…**, rồi chạy `Start.bat` trong thư mục vừa giải nén. Nếu Windows chặn, bấm **More info** → **Run anyway** |
| Sửa file màu / thêm file mà trang không đổi | Kiểm tra file đang sửa nằm trong **thư mục đã giải nén** (không phải trong file zip, không phải thư mục Temp). Mở file bằng File Explorer từ thư mục đó rồi sửa |
| Sửa file màu mà world trông y như cũ | Kiểm tra ô **Màu map** đang ở "Theo bộ map", và file màu nằm đúng thư mục bộ map, tên `PH-<Bộ map>-Colors.json`. Nếu vẫn vậy: màu trong file có thể đang giống màu map ngày thường. Thử đổi hẳn một màu (ví dụ `"g1": "#ff0000"`) để thấy trang có đổi không |
| Trang đứng ở "Đang tải…" hoặc không cập nhật | Đóng cửa sổ đen, chạy lại `Start.bat`, rồi bấm **Ctrl + F5** trên trang |
| Đồ riêng của nhân vật không hiện | Tên sau `--` phải trùng tên nhân vật trong `Char-<Tên>`, và phải chọn đúng nhân vật đó ở ô "Nhân vật" |
| Model hiện thành khối màu | Tên file chưa đúng mẫu, hoặc file đang lỗi (chấm đỏ). Xem tab Xem model |
| Dùng máy Mac (không chạy được Start.bat) | Xem mục bên dưới |

### Mở không cần Start.bat (Mac, hoặc máy chặn file .bat)

1. Mở thẳng file `index.html` bằng Chrome.
2. Bấm **Chọn thư mục…**, chọn cả thư mục **`PH-Art-Preview`** (để có luôn màu các map sẵn có), hoặc chỉ thư mục `assets`.

Cách này **không tự cập nhật**: sửa file xong thì bấm **Tải lại** và chọn lại thư mục.
