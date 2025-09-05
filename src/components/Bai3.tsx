import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

export default function Bai3() {
  return (
    <div style={{display: "flex"}}>
        <Card style={{ width: '18rem', margin: "10px" }}>
      <Card.Img variant="top" src="https://vietbis.vn/Image/Picture/Laptop/macbook-air-2018.jpg" />
      <Card.Body>
        <Card.Title>MacBook Air 2018</Card.Title>
        <Card.Text>
          The reason I am selling the machine is because it is too much power for what I need
        </Card.Text>
        <Button variant="primary">Xem chi tiết</Button>
        <span style={{marginLeft: "40px"}}>30.000.000 đ</span>
      </Card.Body>
    </Card>
    <Card style={{ width: '18rem', margin: "10px"  }}>
      <Card.Img variant="top" src="https://vietbis.vn/Image/Picture/Laptop/macbook-air-2018.jpg" />
      <Card.Body>
        <Card.Title>MacBook Pro 2019</Card.Title>
        <Card.Text>
          The reason I am selling the machine is because it is too much power for what I need.
        </Card.Text>
        <Button variant="primary">Xem chi tiết</Button>
        <span style={{marginLeft: "40px"}}>30.000.000 đ</span>
      </Card.Body>
    </Card>
    </div>
  )
}
