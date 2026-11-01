function KartuProfil(props) {
  return (
    <div className="kartu-profil">
      <h2>{props.nama}</h2>
      <p>NIM: {props.nim}</p>
      <p>Program Studi: {props.prodi}</p>
    </div>
  );
}

export default KartuProfil;
