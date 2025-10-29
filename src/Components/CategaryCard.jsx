import Card from 'react-bootstrap/Card';

function CategaryCard({fileName,categaryName}) {
  return (
    <Card className=" text-white" style={{ width: '350px', height:'234px', padding:'0', margin:'10px',overflow:'hidden', borderRadius:'15px' }}>
      <Card.Img src={`public/${fileName}`} alt="Card image"style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <Card.ImgOverlay style={{background:'rgba(0, 0, 0, 0.5)',display:'flex',justifyContent:'center',alignItems:'center'}}>
        <Card.Title style={{textAlign:"center" ,fontSize:"35px"}}>{categaryName}</Card.Title>
        <Card.Text>
          
        </Card.Text>
        <Card.Text> </Card.Text>
      </Card.ImgOverlay>
    </Card>
  );
}

export default CategaryCard;