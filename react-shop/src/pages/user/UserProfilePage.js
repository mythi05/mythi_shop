import React, { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import UserHeader from "../../layouts/user/UserHeader";
import UserFooter from "../../layouts/user/UserFooter";
import { Container, Row, Col, Form, Button, Spinner } from "react-bootstrap";

const UserProfilePage = ({ userId }) => {
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    phoneNumber: "",
    address: "",
    dateOfBirth: "",
    role: "USER",
    status: true,
    password: "",           // mật khẩu mới
    confirmPassword: "",    // xác nhận mật khẩu
  });

  useEffect(() => {
    if (!userId) return;

    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await axiosClient.get(`/users/${userId}`);
        const data = res.data;

        setUser(data);
        setFormData({
          username: data.username || "",
          name: data.name || "",
          email: data.email || "",
          phoneNumber: data.phoneNumber || "",
          address: data.address || "",
          dateOfBirth: data.dateOfBirth || "",
          role: data.role || "USER",
          status: data.status !== undefined ? data.status : true,
          password: "",
          confirmPassword: "",
        });
      } catch (err) {
        console.error("❌ Lỗi tải user:", err);
        alert("Không tải được thông tin user!");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    // So sánh dữ liệu thông tin
    const isChangedInfo =
      (formData.name || "") !== (user.name || "") ||
      (formData.email || "") !== (user.email || "") ||
      (formData.phoneNumber || "") !== (user.phoneNumber || "") ||
      (formData.address || "") !== (user.address || "") ||
      String(formData.dateOfBirth || "") !== String(user.dateOfBirth || "");

    // Kiểm tra mật khẩu
    const isChangingPassword = formData.password || formData.confirmPassword;
    if (isChangingPassword && formData.password !== formData.confirmPassword) {
      alert("❌ Mật khẩu và xác nhận mật khẩu không khớp!");
      return;
    }

    if (!isChangedInfo && !isChangingPassword) {
      alert("Mời bạn chỉnh sửa thông tin hoặc nhập mật khẩu mới");
      return;
    }

    // Chuẩn bị dữ liệu gửi lên API
    const updateData = {
      ...formData,
      password: isChangingPassword ? formData.password : undefined, // nếu trống thì giữ nguyên
    };

    try {
      await axiosClient.put(`/users/${userId}`, updateData);
      alert("✅ Cập nhật thông tin thành công!");
      setEditing(false);
      setUser({ ...user, ...formData }); // cập nhật dữ liệu gốc
      setFormData({ ...formData, password: "", confirmPassword: "" }); // reset password
    } catch (err) {
      console.error(err);
      alert("❌ Cập nhật thất bại!");
    }
  };

  const handleCancel = () => {
    if (user) {
      setFormData({
        username: user.username || "",
        name: user.name || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        address: user.address || "",
        dateOfBirth: user.dateOfBirth || "",
        role: user.role || "USER",
        status: user.status !== undefined ? user.status : true,
        password: "",
        confirmPassword: "",
      });
    }
    setEditing(false);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <>
      <UserHeader />

      <Container className="my-5">
        <h3 className="text-center mb-4">Hồ sơ người dùng</h3>
        <Row className="justify-content-center">
          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control type="text" value={formData.username} readOnly disabled />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Họ tên</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Số điện thoại</Form.Label>
                <Form.Control
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Địa chỉ</Form.Label>
                <Form.Control
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Ngày sinh</Form.Label>
                <Form.Control
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </Form.Group>

              {/* Mật khẩu mới */}
              {editing && (
                <>
                  <Form.Group className="mb-3">
                    <Form.Label>Mật khẩu mới</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Để trống nếu không đổi"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Xác nhận mật khẩu</Form.Label>
                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Nhập lại mật khẩu mới"
                    />
                  </Form.Group>
                </>
              )}

              <div className="d-flex justify-content-center gap-2 mt-3">
                {!editing ? (
                  <Button variant="primary" onClick={() => setEditing(true)}>
                    ✏️ Chỉnh sửa
                  </Button>
                ) : (
                  <>
                    <Button variant="success" type="submit">
                      💾 Lưu
                    </Button>
                    <Button variant="secondary" onClick={handleCancel}>
                      ❌ Hủy
                    </Button>
                  </>
                )}
              </div>
            </Form>
          </Col>
        </Row>
      </Container>

      <UserFooter />
    </>
  );
};

export default UserProfilePage;
