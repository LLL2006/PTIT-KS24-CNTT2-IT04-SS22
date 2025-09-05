import Table from 'react-bootstrap/Table';
import Button from "react-bootstrap/Button";


export default function Bai9() {
  return (
    <div>
       <Table striped bordered hover className="text-center align-middle">
      <thead>
        <tr>
          <th>STT</th>
          <th>Họ và Tên</th>
          <th>Giới tính</th>
          <th>Ngày sinh</th>
          <th>Email</th>
          <th>Địa chỉ</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Nguyễn Văn A</td>
          <td>Nam</td>
          <td>01/01/1999</td>
          <td>NguyenVanA@gmail.com</td>
          <td>Hà Nội</td>
          <td className="d-flex gap-2">
            <Button variant="warning">Sửa</Button>
            <Button variant="danger">Xoá</Button>
          </td>
        </tr>
        <tr>
          <td>2</td>
          <td>Trần Thị B</td>
          <td>Nữ</td>
          <td>02/02/1995</td>
          <td>TranThiB@gmail.com</td>
          <td>Hà Nội</td>
          <td className="d-flex gap-2">
            <Button variant="warning">Sửa</Button>
            <Button variant="danger">Xoá</Button>
          </td>
        </tr>
        <tr>
          <td>3</td>
          <td>Phạm Văn C</td>
          <td>Nam</td>
          <td>03/03/1992</td>
          <td>PhamVanC@gmail.com</td>
          <td>Hà Nội</td>
          <td className="d-flex gap-2">
            <Button variant="warning">Sửa</Button>
            <Button variant="danger">Xoá</Button>
          </td>
        </tr>
      </tbody>
    </Table>
    </div>
  )
}
