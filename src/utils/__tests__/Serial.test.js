jest.setTimeout(60000);

let port;
let cancel;
let releaseReadLock;
let releaseWriteLock;
let read;
let logCallback;
let serial;
let Serial;

describe('Serial', () => {
  beforeAll(async() => {
    /**
     * require component instead of import so that we can properly
     * pre-populate the local storage
     */
    Serial = require('../Serial').default;
  });

  beforeEach(() => {
    cancel = jest.fn();
    releaseReadLock = jest.fn();
    releaseWriteLock = jest.fn();
    read = jest.fn();
    logCallback = jest.fn();

    port = {
      open: jest.fn(),
      close: jest.fn(),
      writable: { getWriter:  () => ({ releaseLock: releaseWriteLock }) },
      readable: {
        getReader:  () => ({
          releaseLock: releaseReadLock,
          read,
          cancel,
        }),
      },
    };

    serial = new Serial(port);
  });

  it('should throw without port', async() => {
    serial = new Serial();

    await expect(() => serial.open()).rejects.toThrow();
    await serial.close();
  });

  it('should read with port', async() => {
    await serial.open();
    expect(port.open).toHaveBeenCalled();

    serial.setLogCallback(logCallback);

    const utilization = serial.getUtilization();
    expect(utilization.up).toEqual(0);
    expect(utilization.down).toEqual(0);

    await serial.close();
    expect(port.close).toHaveBeenCalled();
    expect(cancel).toHaveBeenCalled();
    expect(releaseReadLock).toHaveBeenCalled();
    expect(releaseWriteLock).toHaveBeenCalled();

    expect(read).toHaveBeenCalled();
  });

  it('should handle failed reads', async() => {
    const read = () => { throw new Error(); };

    port = {
      open: jest.fn(),
      close: jest.fn(),
      writable: { getWriter:  () => ({ releaseLock: releaseWriteLock }) },
      readable: {
        getReader:  () => ({
          releaseLock: releaseReadLock,
          read,
          cancel,
        }),
      },
    };

    serial = new Serial(port);
    expect(() => serial.open()).not.toThrow();
  });

  it('should handle successful reads', async() => {
    const read = () => ({ value: { byteLength: 50 } });

    port = {
      open: jest.fn(),
      close: jest.fn(),
      writable: { getWriter:  () => ({ releaseLock: releaseWriteLock }) },
      readable: {
        getReader:  () => ({
          releaseLock: releaseReadLock,
          read,
          cancel,
        }),
      },
    };

    serial = new Serial(port);
    expect(() => serial.open()).not.toThrow();
  });

  it('should reject commands once the port is disconnected', async() => {
    const { PortClosedError } = require('../Errors');

    await serial.open();
    await serial.disconnect();

    await expect(serial.executeCommand(new Uint8Array([1]), jest.fn())).rejects.toThrow(PortClosedError);
  });

  it('should refuse a command sent while the port closes', async() => {
    const { PortClosedError } = require('../Errors');
    let finishClose;
    port.close = jest.fn(() => new Promise((r) => {
      finishClose = r;
    }));

    await serial.open();
    const closing = serial.close();
    await new Promise((r) => setTimeout(r, 0));

    // The battery state for example, asked while the port closes
    await expect(serial.executeCommand(new Uint8Array([1]), jest.fn())).rejects.toThrow(PortClosedError);

    finishClose();
    await closing;
  });

  it('should close the port even when the motor stop fails', async() => {
    await serial.open();
    jest.spyOn(serial.msp, 'stopAllMotors').mockRejectedValue(new Error('Timed out after 1000ms'));

    await expect(serial.close()).resolves.toBe(undefined);
    expect(cancel).toHaveBeenCalled();
    expect(releaseReadLock).toHaveBeenCalled();
    expect(releaseWriteLock).toHaveBeenCalled();
    expect(port.close).toHaveBeenCalled();
  });

  it('should only stop the keep alive on disconnect, no exit sent to the closed port', async() => {
    await serial.open();
    const stop = jest.spyOn(serial.fourWay, 'stop');
    const exit = jest.spyOn(serial.fourWay, 'exit');

    await serial.disconnect();

    expect(stop).toHaveBeenCalled();
    expect(exit).not.toHaveBeenCalled();
  });

  it('should execute MSP commands', async() => {
    const read = () => ({ value: { byteLength: 50 } });
    const write = jest.fn();

    port = {
      open: jest.fn(),
      close: jest.fn(),
      writable: {
        getWriter:  () => ({
          releaseLock: releaseWriteLock,
          write,
        }),
      },
      readable: {
        getReader:  () => ({
          releaseLock: releaseReadLock,
          read,
          cancel,
        }),
      },
    };

    serial = new Serial(port);
    await serial.open();

    // commands will all time out
    await expect(() => serial.enable4WayInterface()).rejects.toThrow();
    await expect(() => serial.getApiVersion()).rejects.toThrow();
    await expect(() => serial.getBatteryState()).rejects.toThrow();
    await expect(() => serial.getBoardInfo()).rejects.toThrow();
    await expect(() => serial.getBuildInfo()).rejects.toThrow();
    await expect(() => serial.getFcVariant()).rejects.toThrow();
    await expect(() => serial.getFcVersion()).rejects.toThrow();
    await expect(() => serial.getFeatures()).rejects.toThrow();
    await expect(() => serial.getMotorData()).rejects.toThrow();
    await expect(() => serial.getUid()).rejects.toThrow();
    await expect(() => serial.spinAllMotors()).rejects.toThrow();
    await expect(() => serial.spinMotor()).rejects.toThrow();
    await expect(() => serial.stopAllMotors()).rejects.toThrow();
  });

  it('should execute 4Way interface commands', async() => {
    jest.setTimeout(60000);

    const read = () => ({ value: { byteLength: 50 } });
    const write = jest.fn();

    port = {
      open: jest.fn(),
      close: jest.fn(),
      writable: {
        getWriter:  () => ({
          releaseLock: releaseWriteLock,
          write,
        }),
      },
      readable: {
        getReader:  () => ({
          releaseLock: releaseReadLock,
          read,
          cancel,
        }),
      },
    };

    serial = new Serial(port);
    await serial.open();

    expect(serial.startFourWayInterface()).toBe(undefined);
    await expect(serial.exitFourWayInterface()).resolves.toBe(undefined);

    // Will throw errors without hardware being present
    await expect(serial.resetFourWayInterface()).rejects.toThrow();
    await expect(serial.getFourWayInterfaceInfo()).rejects.toThrow();
    await expect(serial.writeHex()).rejects.toThrow();
    await expect(serial.writeSettings()).rejects.toThrow();
    await expect(serial.readAddress(null, null)).rejects.toThrow();
    await expect(serial.readAddress(null, null, 0)).rejects.toThrow();
  });

  it('should open direct 4-way interface when device responds', async() => {
    const FourWay = require('../FourWay').default;
    const read = () => ({ value: { byteLength: 50 } });
    const write = jest.fn();

    port = {
      open: jest.fn(),
      close: jest.fn(),
      writable: {
        getWriter: () => ({
          releaseLock: releaseWriteLock,
          write,
        }),
      },
      readable: {
        getReader: () => ({
          releaseLock: releaseReadLock,
          read,
          cancel,
        }),
      },
    };

    serial = new Serial(port);

    // Mock FourWay.sendMessagePromised to return a valid interface name response
    jest.spyOn(FourWay.prototype, 'sendMessagePromised')
      .mockResolvedValueOnce({ command: 0x32, params: [0x6D, 0x34, 0x77, 0x46, 0x43, 0x49, 0x6E, 0x74, 0x66] }) // cmd_InterfaceGetName
      .mockResolvedValueOnce({ command: 0x30 }) // cmd_InterfaceTestAlive
      .mockResolvedValueOnce({ command: 0x31, params: [0x6B] }) // cmd_ProtocolGetVersion
      .mockResolvedValueOnce({ command: 0x33, params: [0xC8, 0x05] }) // cmd_InterfaceGetVersion
      .mockResolvedValueOnce({ command: 0x34 }); // cmd_InterfaceSetMode

    const result = await serial.openDirect();

    expect(result).toBe(true);
    expect(serial.isDirect4Way).toBe(true);
    expect(port.open).toHaveBeenCalledWith({ baudRate: 38400 });

    jest.restoreAllMocks();
  });

  it('should return false from openDirect when no 4-way device responds', async() => {
    const FourWay = require('../FourWay').default;
    const read = () => ({ value: { byteLength: 50 } });
    const write = jest.fn();

    port = {
      open: jest.fn(),
      close: jest.fn(),
      writable: {
        getWriter: () => ({
          releaseLock: releaseWriteLock,
          write,
        }),
      },
      readable: {
        getReader: () => ({
          releaseLock: releaseReadLock,
          read,
          cancel,
        }),
      },
    };

    serial = new Serial(port);

    // Mock FourWay.sendMessagePromised to throw (no 4-way device responds)
    jest.spyOn(FourWay.prototype, 'sendMessagePromised')
      .mockRejectedValueOnce(new Error('Timed out after 1000ms'));

    const result = await serial.openDirect();

    expect(result).toBe(false);
    expect(serial.isDirect4Way).toBe(false);

    jest.restoreAllMocks();
  });
});
