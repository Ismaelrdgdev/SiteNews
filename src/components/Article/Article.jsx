import "./style.css"

export function Article ({title, provider, description, thumbnail, link}){
    return(
        <article id="article">
            <img src={thumbnail} alt={title} width={250}/>
            <div className="article-info">
                <h2><a href={link} rel="noreferrer" target="_blank">{title}</a> </h2>
                <h3>{provider}</h3>
                <p>{description}</p>
            </div>
        </article>
    );
}