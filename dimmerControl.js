function process_events(event) {
  if (event.component==="input:0" && typeof event.info.event != "undefined") {
    event = event.info.event;
    if (event==="single_push") {
      Shelly.call("Light.toggle", {id:0});
    } else if (event==="btn_up") {
      btn_down = false;
      Shelly.call("Light.DimStop", {id:0});
    } else if (event==="btn_down") {
      Shelly.call("Light.DimUp", {id:0});
      btn_down = true;
    }
  }
  if (event.component==="light:0" && typeof event.info.event != "undefined") {
    if (event.info.event === "brightness_change" && btn_down) {
      console.log("brightness_change:", event.info.brightness);
      if (event.info.brightness == 100) {
        Shelly.call("Light.DimDown", {id:0});
      } if (event.info.brightness < 3) {
        Shelly.call("Light.DimUp", {id:0});
      }
    }
  }
}

Shelly.addEventHandler(process_events)