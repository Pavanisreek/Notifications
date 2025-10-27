const Notification = (props) => {
  //  Write your code here.
  let { className, url, text } = props;
  return (
    <div className={`con22 ${className}`}>
      <img src={url} className="image" />
      <p className="message">{text}</p>
    </div>
  );
};

const element = (
  //  Write your code here.
  <div className="con1">
    <h1 className="head">Notifications</h1>
    <div className="con2">
      <Notification
        className="information"
        url="https://assets.ccbp.in/frontend/react-js/primary-icon-img.png"
        text="Information Message"
      />
      <Notification
        className="success"
        url="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
        text="Success Message"
      />
      <Notification
        className="warning"
        url="https://assets.ccbp.in/frontend/react-js/warning-icon-img.png"
        text="Warning Message"
      />
      <Notification
        className="error"
        url="https://assets.ccbp.in/frontend/react-js/danger-icon-img.png"
        text="Error Message"
      />
    </div>
  </div>
);

ReactDOM.render(element, document.getElementById("root"));
