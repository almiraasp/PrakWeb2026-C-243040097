function ItemMatkul(props) {
  return (
    <div className="item-matkul">
      <h3>{props.nama}</h3>
      <p>Dosen: {props.dosen}</p>
      <p>SKS: {props.sks}</p>
    </div>
  );
}

export default ItemMatkul;
