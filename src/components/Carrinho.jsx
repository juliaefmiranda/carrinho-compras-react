import styles from "./Carrinho.module.css";

function Carrinho({ pedidos }) {
    const valorTotal = pedidos.reduce((acc, item) => {
        return acc + item.preco * item.quantidade;
    }, 0);

    return (
        <div className={styles.containerCarrinho}>

            <div className={styles.subtituloBox}>
                 <h2>🛒 Resumo da Compra</h2>
            </div>

            <ul className={styles.listaProdutos}>
                {pedidos.map((item) => {
                    const subtotal = item.preco * item.quantidade;

                    return (
                        <li key={item.id} className={styles.cardItem}>
                            <img className={styles.fotoProduto} src={item.imagem} />
                            <div className={styles.infoProduto}>
                                <h3>{item.infoProduto}</h3>
                                <p>{item.infoProduto}</p>
                            </div>

                            <div className={styles.precoBox}>
                                <span>R$ {subtotal.toFixed(2)}</span>
                            </div>
                        </li>
                    )
                })}
            </ul>

            <hr className={styles.linhaDivisoria} />

            <div className={styles.totalBox}>
                <span>Total a pagar:</span>
                <span className={styles.valorDestaque}>R$ {valorTotal}</span>
            </div>

            <div className={styles.botaoBox}>
                <button className={styles.botaoFinalizar}>Finalizar Compra</button>
            </div>
        </div>
    )
}

export default Carrinho;