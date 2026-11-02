function ProjectCard(props) {
  return (
    <div className="project-card">
      <h3>{props.nama}</h3>
      <p>{props.deskripsi}</p>

      <div className="project-tags">
        {props.teknologi.map((tech, index) => (
          <span key={index}>#{tech}</span>
        ))}
      </div>

      <a href={props.repository} target="_blank" rel="nooper noreferrer" className="repo-button">
        Lihat Repository Github
      </a>
    </div>
  );
}

export default ProjectCard;
