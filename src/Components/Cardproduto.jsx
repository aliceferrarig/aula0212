import "/src/CSS/cardproduto.css"
function Cardproduto() {
  return (
    <div className="cardproduct">
      
       <img
  src="/img/cafedegato.jpg"
  alt=""
  className="cardimage"
/>
      <h3 className="cardtitle">Produtos Selecionados</h3>
      <span className="cardprice">R$ 39,99</span>
      <button className="cardbutton">Comprar</button>
    </div>
    
  );
}

export default Cardproduto;
