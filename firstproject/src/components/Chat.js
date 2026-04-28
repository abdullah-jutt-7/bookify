import React, { useEffect } from "react";

export default function Chat() {
  useEffect(() => {
    (function (d, m) {
      var kommunicateSettings = {
        // appId: "22a8ea86919f2cfa5d938d3e875cc10c7",
        appId: "13156e67656a7fa94d81fd5635d6693ac",
        
        popupWidget: true,
        automaticChatOpenOnNavigation: true,
      };

      var s = document.createElement("script");
      s.type = "text/javascript";
      s.async = true;
      s.src = "https://widget.kommunicate.io/v2/kommunicate.app";

      var h = document.getElementsByTagName("head")[0];
      h.appendChild(s);

      window.kommunicate = m;
      m._globals = kommunicateSettings;
    })(document, window.kommunicate || {});
  }, []);

  return null;
}