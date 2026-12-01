# ShopMini - Bài tập thực hành 03

## Phân chia quản lý State và Lý do

1. **Local State (`useState`)**:
   - **Dữ liệu**: Từ khóa tìm kiếm sản phẩm (`searchTerm` ở `HomePage`), dữ liệu nhập form đăng nhập (`username`, `password`, `error` ở `LoginPage`), trạng thái thông báo đặt hàng thành công (`isOrdered` ở `CheckoutPage`).
   - **Lý do**: Đây là các state cục bộ chỉ phục vụ giao diện của duy nhất một component, không cần chia sẻ sang các trang khác và tự hủy khi component unmount.

2. **Context API (`ThemeContext`, `AuthContext`)**:
   - **Dữ liệu**: Giao diện Sáng/Tối (`theme`) và thông tin phiên đăng nhập người dùng (`user`).
   - **Lý do**: Dữ liệu toàn cục nhưng tần suất cập nhật rất thấp (chỉ đổi khi người dùng bấm nút đăng nhập/đăng xuất hoặc đổi theme). Context API gọn nhẹ, tránh phải cài đặt boilerplate phức tạp của Redux cho các tác vụ xác thực và UI cơ bản.

3. **Redux Toolkit (`productsSlice`, `cartSlice`)**:
   - **Dữ liệu**: Danh sách sản phẩm gọi từ API (kèm trạng thái `loading`, `succeeded`, `failed`) và dữ liệu giỏ hàng (`items`, tính tổng số lượng, tổng tiền).
   - **Lý do**: 
     - `productsSlice` tận dụng `createAsyncThunk` để quản lý vòng đời gọi API bất đồng bộ chuẩn xác và cache dữ liệu giữa trang chủ và trang chi tiết.
     - `cartSlice` có logic cập nhật phức tạp (thêm, xóa, tăng/giảm số lượng, xóa toàn bộ) và cần tính toán dữ liệu phái sinh (tổng tiền, tổng số lượng hiển thị trên Header) thông qua Selectors mà không gây re-render thừa cho toàn bộ cây component.