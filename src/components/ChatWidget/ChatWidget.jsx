import styles from "./ChatWidget.module.css";

function ChatWidget() {
  return (
    <div className={styles.wrapper}>

      {/* WhatsApp */}
      <a
        href="https://wa.me/923085936366"
        target="_blank"
        rel="noreferrer"
        className={styles.whatsapp}
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>

      {/* Call */}
      <a href="tel:+923085936366" className={styles.call}>
        <i className="fa-solid fa-phone"></i>
      </a>

    </div>
  );
}

export default ChatWidget;