import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function Bai8() {
  return (
    <div>
        <Container className="d-flex justify-content-center mt-5">
            <Form>
                <h1 className="text-center mb-4">Đăng ký tài khoản</h1>
      <Row>
        <Col>
        <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" placeholder="Nhập email" />
      </Form.Group>
      </Col>
      <Col>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Nhập mật khẩu" />
      </Form.Group>
      </Col>
      </Row>
      <Row>
        <Col>
        <Form.Group className="mb-3" controlId="formBasicName">
        <Form.Label>Họ và tên</Form.Label>
        <Form.Control type="string" placeholder="Ví dụ: Nguyễn Văn A" />
      </Form.Group>
        </Col>
      </Row>
      <Row>
        <Col>
        <Form.Group className="mb-3" controlId="formBasicAddress">
        <Form.Label>Họ và tên</Form.Label>
        <Form.Control type="string" placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
      </Form.Group>
        </Col>
      </Row>
      <Row  className="mb-3">
          <Col>
            <Form.Group controlId="city">
              <Form.Label>Thành phố</Form.Label>
              <Form.Select>
                <option>Hà Nội</option>
                <option>Đà Nẵng</option>
                <option>Thanh Hóa</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId="district">
              <Form.Label>Quận</Form.Label>
              <Form.Select>
                <option>Thanh Xuân</option>
                <option>Hà Đông</option>
                <option>Ba Đình</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId="postCode">
              <Form.Label>Mã bưu điện</Form.Label>
              <Form.Control />
            </Form.Group>
          </Col>
        </Row>
      
      <div className="text-center">
        <Button variant="primary" type="submit" >
        Submit
      </Button>
      </div>
    </Form>

        </Container>
    </div>
  )
}
