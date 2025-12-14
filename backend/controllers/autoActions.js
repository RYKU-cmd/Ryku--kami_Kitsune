export const executeAction = async (device, action) => {
  switch (action.type) {
    case 'close-heavy-processes':
      console.log(`Device ${device.name}: Heavy processes closed.`);
      break;
    case 'restart-apps':
      console.log(`Device ${device.name}: Applications restarted.`);
      break;
    case 'clean-temp-files':
      console.log(`Device ${device.name}: Temporary files cleaned.`);
      break;
    case 'alert':
      console.log(`Device ${device.name}: ALERT - ${action.message}`);
      break;
    default:
      console.log(`Device ${device.name}: Unknown action ${action.type}`);
  }
};
