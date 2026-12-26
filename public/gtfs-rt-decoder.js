// Lightweight zero-dependency GTFS-Realtime FeedMessage (VehiclePosition) Protobuf wire decoder.
// Works identically in browsers and Node.js.
(function (root) {
  const textDecoder = new TextDecoder("utf-8");

  function readVarint(bytes, state) {
    let result = 0;
    let shift = 0;
    while (state.pos < state.end) {
      const b = bytes[state.pos++];
      if (shift < 28) {
        result |= (b & 0x7f) << shift;
      } else {
        result += (b & 0x7f) * Math.pow(2, shift);
      }
      if ((b & 0x80) === 0) return result;
      shift += 7;
    }
    return result;
  }

  function skipField(bytes, state, wireType) {
    if (wireType === 0) {
      readVarint(bytes, state);
    } else if (wireType === 1) {
      state.pos += 8;
    } else if (wireType === 2) {
      const len = readVarint(bytes, state);
      state.pos += len;
    } else if (wireType === 5) {
      state.pos += 4;
    } else {
      state.pos = state.end;
    }
  }

  function readBytesSlice(bytes, state) {
    const len = readVarint(bytes, state);
    const start = state.pos;
    const end = Math.min(state.end, start + len);
    state.pos = end;
    return { start, end };
  }

  function readString(bytes, state) {
    const { start, end } = readBytesSlice(bytes, state);
    return textDecoder.decode(bytes.subarray(start, end));
  }

  function readFloat32(view, state) {
    const val = view.getFloat32(state.pos, true);
    state.pos += 4;
    return val;
  }

  function decodeTrip(bytes, start, end) {
    const st = { pos: start, end };
    const trip = {};
    while (st.pos < st.end) {
      const tag = readVarint(bytes, st);
      const field = tag >>> 3;
      const wire = tag & 7;
      if (field === 1 && wire === 2) trip.tripId = readString(bytes, st);
      else if (field === 2 && wire === 2) trip.startTime = readString(bytes, st);
      else if (field === 3 && wire === 2) trip.startDate = readString(bytes, st);
      else if (field === 5 && wire === 2) trip.routeId = readString(bytes, st);
      else if (field === 6 && wire === 0) trip.directionId = readVarint(bytes, st);
      else skipField(bytes, st, wire);
    }
    return trip;
  }

  function decodeVehicleDescriptor(bytes, start, end) {
    const st = { pos: start, end };
    const vehicle = {};
    while (st.pos < st.end) {
      const tag = readVarint(bytes, st);
      const field = tag >>> 3;
      const wire = tag & 7;
      if (field === 1 && wire === 2) vehicle.id = readString(bytes, st);
      else if (field === 2 && wire === 2) vehicle.label = readString(bytes, st);
      else if (field === 3 && wire === 2) vehicle.licensePlate = readString(bytes, st);
      else skipField(bytes, st, wire);
    }
    return vehicle;
  }

  function decodePosition(bytes, view, start, end) {
    const st = { pos: start, end };
    const pos = {};
    while (st.pos < st.end) {
      const tag = readVarint(bytes, st);
      const field = tag >>> 3;
      const wire = tag & 7;
      if (field === 1 && wire === 5) pos.latitude = readFloat32(view, st);
      else if (field === 2 && wire === 5) pos.longitude = readFloat32(view, st);
      else if (field === 3 && wire === 5) pos.bearing = readFloat32(view, st);
      else if (field === 5 && wire === 5) pos.speed = readFloat32(view, st);
      else skipField(bytes, st, wire);
    }
    return pos;
  }

  const STOP_STATUS_MAP = {
    0: "INCOMING_AT",
    1: "STOPPED_AT",
    2: "IN_TRANSIT_TO",
  };

  const OCCUPANCY_STATUS_MAP = {
    0: "EMPTY",
    1: "MANY_SEATS_AVAILABLE",
    2: "FEW_SEATS_AVAILABLE",
    3: "STANDING_ROOM_ONLY",
    4: "CRUSHED_STANDING_ROOM_ONLY",
    5: "FULL",
    6: "NOT_ACCEPTING_PASSENGERS",
  };

  function decodeVehiclePosition(bytes, view, start, end) {
    const st = { pos: start, end };
    const vp = {};
    while (st.pos < st.end) {
      const tag = readVarint(bytes, st);
      const field = tag >>> 3;
      const wire = tag & 7;
      if (field === 1 && wire === 2) {
        const s = readBytesSlice(bytes, st);
        vp.trip = decodeTrip(bytes, s.start, s.end);
      } else if (field === 8 && wire === 2) {
        const s = readBytesSlice(bytes, st);
        vp.vehicle = decodeVehicleDescriptor(bytes, s.start, s.end);
      } else if (field === 2 && wire === 2) {
        const s = readBytesSlice(bytes, st);
        vp.position = decodePosition(bytes, view, s.start, s.end);
      } else if (field === 3 && wire === 0) {
        vp.currentStopSequence = readVarint(bytes, st);
      } else if (field === 4 && wire === 0) {
        vp.currentStatus = STOP_STATUS_MAP[readVarint(bytes, st)] || "IN_TRANSIT_TO";
      } else if (field === 5 && wire === 0) {
        vp.timestamp = readVarint(bytes, st);
      } else if (field === 7 && wire === 2) {
        vp.stopId = readString(bytes, st);
      } else if (field === 9 && wire === 0) {
        vp.occupancyStatus = OCCUPANCY_STATUS_MAP[readVarint(bytes, st)] || null;
      } else {
        skipField(bytes, st, wire);
      }
    }
    return vp;
  }

  function decodeEntity(bytes, view, start, end) {
    const st = { pos: start, end };
    const entity = {};
    while (st.pos < st.end) {
      const tag = readVarint(bytes, st);
      const field = tag >>> 3;
      const wire = tag & 7;
      if (field === 1 && wire === 2) {
        entity.id = readString(bytes, st);
      } else if (field === 4 && wire === 2) {
        const s = readBytesSlice(bytes, st);
        entity.vehicle = decodeVehiclePosition(bytes, view, s.start, s.end);
      } else {
        skipField(bytes, st, wire);
      }
    }
    return entity;
  }

  function decodeFeedMessage(uint8Array) {
    const bytes =
      uint8Array instanceof Uint8Array ? uint8Array : new Uint8Array(uint8Array);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const st = { pos: 0, end: bytes.byteLength };
    const entities = [];

    while (st.pos < st.end) {
      const tag = readVarint(bytes, st);
      const field = tag >>> 3;
      const wire = tag & 7;
      if (field === 2 && wire === 2) {
        const s = readBytesSlice(bytes, st);
        entities.push(decodeEntity(bytes, view, s.start, s.end));
      } else {
        skipField(bytes, st, wire);
      }
    }
    return { entity: entities };
  }

  const api = { decodeFeedMessage };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.GtfsRtDecoder = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
