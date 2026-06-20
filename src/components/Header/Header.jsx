import style from "./style.module.scss"

export const Header:React.FC = ()=>{
    return(
        <header className={style.header}>
            <div>
                <h1>JORNAL DO DIA</h1>
            </div>
        </header>
    )
}