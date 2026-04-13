import styles from './Carrinho.module.css';

function Carrinho({ pedidos }) {
    const valorTotal = pedidos.reduce((acc, item) => {
        return acc + item.preco * item.quantidade;
    }, 0);

    return (
        <div className={styles.containerCarrinho}>
            <div className={styles.subtituloBox}>
                <h2 className={styles.subtitulo}>🛒 Resumo da Compra</h2>
            </div>
            <ul className={styles.listaProdutos}>
                {pedidos.map((item) => { //para passar as props
                    const subtotal = item.preco * item.quantidade;

                    return (
                        <li key={item.id} className={styles.cardItem}>
                            <img className={styles.fotoProduto} src={item.imagem}></img>
                            <div className={styles.infoProduto}>
                                <h3>{item.nome}</h3>
                                <p>Quantidade: {item.quantidade}</p>
                            </div>

                            <div className={styles.precoBox}>
                                <span>R$ {subtotal.toFixed(2)}</span>
                            </div>
                        </li>
                    );
                })}
            </ul>

            <hr className={styles.linhaDivisoria} />

            <div className={styles.totalBox}>
                <span className={styles.totalTexto}> Total a pagar:</span>
                <span className={styles.valorDestaque}>R$ {valorTotal}</span>
            </div>

            <div className={styles.botaoBox}>
                <button className={styles.botaoFinalizar}>Finalizar Compra</button>
            </div>
        </div>
    );
}

export default Carrinho;