import { aa as global, ab as toHex, ac as Certificate, ad as lookupResultToBuffer, ae as RequestStatusResponseStatus, P as Principal, af as IDL, ag as AgentError, ah as encode, ai as bufFromBufLike, aj as decode, ak as bufferExports, al as ReplicaRejectCode, am as invalidateSessionAndRelogin, r as ref, A as computed, an as hasSession, a as useAddressCounterStore, ao as Ed25519KeyIdentity, ap as saveSession, a9 as getFinalIdentity, a8 as HttpAgent, aq as Delegation, ar as DelegationChain } from "./index-Di77-UUG.js";
import { g as getData, p as postData } from "./request-DKB5sXEr.js";
function getDefaultAgent() {
  const agent = typeof window === "undefined" ? typeof global === "undefined" ? typeof self === "undefined" ? void 0 : self.ic.agent : global.ic.agent : window.ic.agent;
  if (!agent) {
    throw new Error("No Agent could be found.");
  }
  return agent;
}
const FIVE_MINUTES_IN_MSEC = 5 * 60 * 1e3;
function defaultStrategy() {
  return chain(conditionalDelay(once(), 1e3), backoff(1e3, 1.2), timeout(FIVE_MINUTES_IN_MSEC));
}
function once() {
  let first = true;
  return async () => {
    if (first) {
      first = false;
      return true;
    }
    return false;
  };
}
function conditionalDelay(condition, timeInMsec) {
  return async (canisterId, requestId, status) => {
    if (await condition(canisterId, requestId, status)) {
      return new Promise((resolve) => setTimeout(resolve, timeInMsec));
    }
  };
}
function timeout(timeInMsec) {
  const end = Date.now() + timeInMsec;
  return async (canisterId, requestId, status) => {
    if (Date.now() > end) {
      throw new Error(`Request timed out after ${timeInMsec} msec:
  Request ID: ${toHex(requestId)}
  Request status: ${status}
`);
    }
  };
}
function backoff(startingThrottleInMsec, backoffFactor) {
  let currentThrottling = startingThrottleInMsec;
  return () => new Promise((resolve) => setTimeout(() => {
    currentThrottling *= backoffFactor;
    resolve();
  }, currentThrottling));
}
function chain(...strategies) {
  return async (canisterId, requestId, status) => {
    for (const a of strategies) {
      await a(canisterId, requestId, status);
    }
  };
}
async function pollForResponse(agent, canisterId, requestId, strategy = defaultStrategy(), request, blsVerify) {
  var _a;
  const path = [new TextEncoder().encode("request_status"), requestId];
  const currentRequest = request !== null && request !== void 0 ? request : await ((_a = agent.createReadStateRequest) === null || _a === void 0 ? void 0 : _a.call(agent, { paths: [path] }));
  const state = await agent.readState(canisterId, { paths: [path] }, void 0, currentRequest);
  if (agent.rootKey == null)
    throw new Error("Agent root key not initialized before polling");
  const cert = await Certificate.create({
    certificate: state.certificate,
    rootKey: agent.rootKey,
    canisterId,
    blsVerify
  });
  const maybeBuf = lookupResultToBuffer(cert.lookup([...path, new TextEncoder().encode("status")]));
  let status;
  if (typeof maybeBuf === "undefined") {
    status = RequestStatusResponseStatus.Unknown;
  } else {
    status = new TextDecoder().decode(maybeBuf);
  }
  switch (status) {
    case RequestStatusResponseStatus.Replied: {
      return {
        reply: lookupResultToBuffer(cert.lookup([...path, "reply"])),
        certificate: cert
      };
    }
    case RequestStatusResponseStatus.Received:
    case RequestStatusResponseStatus.Unknown:
    case RequestStatusResponseStatus.Processing:
      await strategy(canisterId, requestId, status);
      return pollForResponse(agent, canisterId, requestId, strategy, currentRequest, blsVerify);
    case RequestStatusResponseStatus.Rejected: {
      const rejectCode = new Uint8Array(lookupResultToBuffer(cert.lookup([...path, "reject_code"])))[0];
      const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(cert.lookup([...path, "reject_message"])));
      throw new Error(`Call was rejected:
  Request ID: ${toHex(requestId)}
  Reject code: ${rejectCode}
  Reject text: ${rejectMessage}
`);
    }
    case RequestStatusResponseStatus.Done:
      throw new Error(`Call was marked as done but we never saw the reply:
  Request ID: ${toHex(requestId)}
`);
  }
  throw new Error("unreachable");
}
const managementCanisterIdl = ({ IDL: IDL2 }) => {
  const bitcoin_network = IDL2.Variant({
    mainnet: IDL2.Null,
    testnet: IDL2.Null
  });
  const bitcoin_address = IDL2.Text;
  const bitcoin_get_balance_args = IDL2.Record({
    network: bitcoin_network,
    address: bitcoin_address,
    min_confirmations: IDL2.Opt(IDL2.Nat32)
  });
  const satoshi = IDL2.Nat64;
  const bitcoin_get_balance_result = satoshi;
  const bitcoin_block_height = IDL2.Nat32;
  const bitcoin_get_block_headers_args = IDL2.Record({
    start_height: bitcoin_block_height,
    end_height: IDL2.Opt(bitcoin_block_height),
    network: bitcoin_network
  });
  const bitcoin_block_header = IDL2.Vec(IDL2.Nat8);
  const bitcoin_get_block_headers_result = IDL2.Record({
    tip_height: bitcoin_block_height,
    block_headers: IDL2.Vec(bitcoin_block_header)
  });
  const bitcoin_get_current_fee_percentiles_args = IDL2.Record({
    network: bitcoin_network
  });
  const millisatoshi_per_byte = IDL2.Nat64;
  const bitcoin_get_current_fee_percentiles_result = IDL2.Vec(millisatoshi_per_byte);
  const bitcoin_get_utxos_args = IDL2.Record({
    network: bitcoin_network,
    filter: IDL2.Opt(IDL2.Variant({
      page: IDL2.Vec(IDL2.Nat8),
      min_confirmations: IDL2.Nat32
    })),
    address: bitcoin_address
  });
  const bitcoin_block_hash = IDL2.Vec(IDL2.Nat8);
  const outpoint = IDL2.Record({
    txid: IDL2.Vec(IDL2.Nat8),
    vout: IDL2.Nat32
  });
  const utxo = IDL2.Record({
    height: IDL2.Nat32,
    value: satoshi,
    outpoint
  });
  const bitcoin_get_utxos_result = IDL2.Record({
    next_page: IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    tip_height: bitcoin_block_height,
    tip_block_hash: bitcoin_block_hash,
    utxos: IDL2.Vec(utxo)
  });
  const bitcoin_send_transaction_args = IDL2.Record({
    transaction: IDL2.Vec(IDL2.Nat8),
    network: bitcoin_network
  });
  const canister_id = IDL2.Principal;
  const canister_info_args = IDL2.Record({
    canister_id,
    num_requested_changes: IDL2.Opt(IDL2.Nat64)
  });
  const change_origin = IDL2.Variant({
    from_user: IDL2.Record({ user_id: IDL2.Principal }),
    from_canister: IDL2.Record({
      canister_version: IDL2.Opt(IDL2.Nat64),
      canister_id: IDL2.Principal
    })
  });
  const snapshot_id = IDL2.Vec(IDL2.Nat8);
  const change_details = IDL2.Variant({
    creation: IDL2.Record({ controllers: IDL2.Vec(IDL2.Principal) }),
    code_deployment: IDL2.Record({
      mode: IDL2.Variant({
        reinstall: IDL2.Null,
        upgrade: IDL2.Null,
        install: IDL2.Null
      }),
      module_hash: IDL2.Vec(IDL2.Nat8)
    }),
    load_snapshot: IDL2.Record({
      canister_version: IDL2.Nat64,
      taken_at_timestamp: IDL2.Nat64,
      snapshot_id
    }),
    controllers_change: IDL2.Record({
      controllers: IDL2.Vec(IDL2.Principal)
    }),
    code_uninstall: IDL2.Null
  });
  const change = IDL2.Record({
    timestamp_nanos: IDL2.Nat64,
    canister_version: IDL2.Nat64,
    origin: change_origin,
    details: change_details
  });
  const canister_info_result = IDL2.Record({
    controllers: IDL2.Vec(IDL2.Principal),
    module_hash: IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    recent_changes: IDL2.Vec(change),
    total_num_changes: IDL2.Nat64
  });
  const canister_status_args = IDL2.Record({ canister_id });
  const log_visibility = IDL2.Variant({
    controllers: IDL2.Null,
    public: IDL2.Null,
    allowed_viewers: IDL2.Vec(IDL2.Principal)
  });
  const definite_canister_settings = IDL2.Record({
    freezing_threshold: IDL2.Nat,
    controllers: IDL2.Vec(IDL2.Principal),
    reserved_cycles_limit: IDL2.Nat,
    log_visibility,
    wasm_memory_limit: IDL2.Nat,
    memory_allocation: IDL2.Nat,
    compute_allocation: IDL2.Nat
  });
  const canister_status_result = IDL2.Record({
    status: IDL2.Variant({
      stopped: IDL2.Null,
      stopping: IDL2.Null,
      running: IDL2.Null
    }),
    memory_size: IDL2.Nat,
    cycles: IDL2.Nat,
    settings: definite_canister_settings,
    query_stats: IDL2.Record({
      response_payload_bytes_total: IDL2.Nat,
      num_instructions_total: IDL2.Nat,
      num_calls_total: IDL2.Nat,
      request_payload_bytes_total: IDL2.Nat
    }),
    idle_cycles_burned_per_day: IDL2.Nat,
    module_hash: IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    reserved_cycles: IDL2.Nat
  });
  const clear_chunk_store_args = IDL2.Record({ canister_id });
  const canister_settings = IDL2.Record({
    freezing_threshold: IDL2.Opt(IDL2.Nat),
    controllers: IDL2.Opt(IDL2.Vec(IDL2.Principal)),
    reserved_cycles_limit: IDL2.Opt(IDL2.Nat),
    log_visibility: IDL2.Opt(log_visibility),
    wasm_memory_limit: IDL2.Opt(IDL2.Nat),
    memory_allocation: IDL2.Opt(IDL2.Nat),
    compute_allocation: IDL2.Opt(IDL2.Nat)
  });
  const create_canister_args = IDL2.Record({
    settings: IDL2.Opt(canister_settings),
    sender_canister_version: IDL2.Opt(IDL2.Nat64)
  });
  const create_canister_result = IDL2.Record({ canister_id });
  const delete_canister_args = IDL2.Record({ canister_id });
  const delete_canister_snapshot_args = IDL2.Record({
    canister_id,
    snapshot_id
  });
  const deposit_cycles_args = IDL2.Record({ canister_id });
  const ecdsa_curve = IDL2.Variant({ secp256k1: IDL2.Null });
  const ecdsa_public_key_args = IDL2.Record({
    key_id: IDL2.Record({ name: IDL2.Text, curve: ecdsa_curve }),
    canister_id: IDL2.Opt(canister_id),
    derivation_path: IDL2.Vec(IDL2.Vec(IDL2.Nat8))
  });
  const ecdsa_public_key_result = IDL2.Record({
    public_key: IDL2.Vec(IDL2.Nat8),
    chain_code: IDL2.Vec(IDL2.Nat8)
  });
  const fetch_canister_logs_args = IDL2.Record({ canister_id });
  const canister_log_record = IDL2.Record({
    idx: IDL2.Nat64,
    timestamp_nanos: IDL2.Nat64,
    content: IDL2.Vec(IDL2.Nat8)
  });
  const fetch_canister_logs_result = IDL2.Record({
    canister_log_records: IDL2.Vec(canister_log_record)
  });
  const http_header = IDL2.Record({ value: IDL2.Text, name: IDL2.Text });
  const http_request_result = IDL2.Record({
    status: IDL2.Nat,
    body: IDL2.Vec(IDL2.Nat8),
    headers: IDL2.Vec(http_header)
  });
  const http_request_args = IDL2.Record({
    url: IDL2.Text,
    method: IDL2.Variant({
      get: IDL2.Null,
      head: IDL2.Null,
      post: IDL2.Null
    }),
    max_response_bytes: IDL2.Opt(IDL2.Nat64),
    body: IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    transform: IDL2.Opt(IDL2.Record({
      function: IDL2.Func([
        IDL2.Record({
          context: IDL2.Vec(IDL2.Nat8),
          response: http_request_result
        })
      ], [http_request_result], ["query"]),
      context: IDL2.Vec(IDL2.Nat8)
    })),
    headers: IDL2.Vec(http_header)
  });
  const canister_install_mode = IDL2.Variant({
    reinstall: IDL2.Null,
    upgrade: IDL2.Opt(IDL2.Record({
      wasm_memory_persistence: IDL2.Opt(IDL2.Variant({ keep: IDL2.Null, replace: IDL2.Null })),
      skip_pre_upgrade: IDL2.Opt(IDL2.Bool)
    })),
    install: IDL2.Null
  });
  const chunk_hash = IDL2.Record({ hash: IDL2.Vec(IDL2.Nat8) });
  const install_chunked_code_args = IDL2.Record({
    arg: IDL2.Vec(IDL2.Nat8),
    wasm_module_hash: IDL2.Vec(IDL2.Nat8),
    mode: canister_install_mode,
    chunk_hashes_list: IDL2.Vec(chunk_hash),
    target_canister: canister_id,
    store_canister: IDL2.Opt(canister_id),
    sender_canister_version: IDL2.Opt(IDL2.Nat64)
  });
  const wasm_module = IDL2.Vec(IDL2.Nat8);
  const install_code_args = IDL2.Record({
    arg: IDL2.Vec(IDL2.Nat8),
    wasm_module,
    mode: canister_install_mode,
    canister_id,
    sender_canister_version: IDL2.Opt(IDL2.Nat64)
  });
  const list_canister_snapshots_args = IDL2.Record({
    canister_id
  });
  const snapshot = IDL2.Record({
    id: snapshot_id,
    total_size: IDL2.Nat64,
    taken_at_timestamp: IDL2.Nat64
  });
  const list_canister_snapshots_result = IDL2.Vec(snapshot);
  const load_canister_snapshot_args = IDL2.Record({
    canister_id,
    sender_canister_version: IDL2.Opt(IDL2.Nat64),
    snapshot_id
  });
  const node_metrics_history_args = IDL2.Record({
    start_at_timestamp_nanos: IDL2.Nat64,
    subnet_id: IDL2.Principal
  });
  const node_metrics = IDL2.Record({
    num_block_failures_total: IDL2.Nat64,
    node_id: IDL2.Principal,
    num_blocks_proposed_total: IDL2.Nat64
  });
  const node_metrics_history_result = IDL2.Vec(IDL2.Record({
    timestamp_nanos: IDL2.Nat64,
    node_metrics: IDL2.Vec(node_metrics)
  }));
  const provisional_create_canister_with_cycles_args = IDL2.Record({
    settings: IDL2.Opt(canister_settings),
    specified_id: IDL2.Opt(canister_id),
    amount: IDL2.Opt(IDL2.Nat),
    sender_canister_version: IDL2.Opt(IDL2.Nat64)
  });
  const provisional_create_canister_with_cycles_result = IDL2.Record({
    canister_id
  });
  const provisional_top_up_canister_args = IDL2.Record({
    canister_id,
    amount: IDL2.Nat
  });
  const raw_rand_result = IDL2.Vec(IDL2.Nat8);
  const schnorr_algorithm = IDL2.Variant({
    ed25519: IDL2.Null,
    bip340secp256k1: IDL2.Null
  });
  const schnorr_public_key_args = IDL2.Record({
    key_id: IDL2.Record({
      algorithm: schnorr_algorithm,
      name: IDL2.Text
    }),
    canister_id: IDL2.Opt(canister_id),
    derivation_path: IDL2.Vec(IDL2.Vec(IDL2.Nat8))
  });
  const schnorr_public_key_result = IDL2.Record({
    public_key: IDL2.Vec(IDL2.Nat8),
    chain_code: IDL2.Vec(IDL2.Nat8)
  });
  const sign_with_ecdsa_args = IDL2.Record({
    key_id: IDL2.Record({ name: IDL2.Text, curve: ecdsa_curve }),
    derivation_path: IDL2.Vec(IDL2.Vec(IDL2.Nat8)),
    message_hash: IDL2.Vec(IDL2.Nat8)
  });
  const sign_with_ecdsa_result = IDL2.Record({
    signature: IDL2.Vec(IDL2.Nat8)
  });
  const schnorr_aux = IDL2.Variant({
    bip341: IDL2.Record({ merkle_root_hash: IDL2.Vec(IDL2.Nat8) })
  });
  const sign_with_schnorr_args = IDL2.Record({
    aux: IDL2.Opt(schnorr_aux),
    key_id: IDL2.Record({
      algorithm: schnorr_algorithm,
      name: IDL2.Text
    }),
    derivation_path: IDL2.Vec(IDL2.Vec(IDL2.Nat8)),
    message: IDL2.Vec(IDL2.Nat8)
  });
  const sign_with_schnorr_result = IDL2.Record({
    signature: IDL2.Vec(IDL2.Nat8)
  });
  const start_canister_args = IDL2.Record({ canister_id });
  const stop_canister_args = IDL2.Record({ canister_id });
  const stored_chunks_args = IDL2.Record({ canister_id });
  const stored_chunks_result = IDL2.Vec(chunk_hash);
  const subnet_info_args = IDL2.Record({ subnet_id: IDL2.Principal });
  const subnet_info_result = IDL2.Record({ replica_version: IDL2.Text });
  const take_canister_snapshot_args = IDL2.Record({
    replace_snapshot: IDL2.Opt(snapshot_id),
    canister_id
  });
  const take_canister_snapshot_result = snapshot;
  const uninstall_code_args = IDL2.Record({
    canister_id,
    sender_canister_version: IDL2.Opt(IDL2.Nat64)
  });
  const update_settings_args = IDL2.Record({
    canister_id: IDL2.Principal,
    settings: canister_settings,
    sender_canister_version: IDL2.Opt(IDL2.Nat64)
  });
  const upload_chunk_args = IDL2.Record({
    chunk: IDL2.Vec(IDL2.Nat8),
    canister_id: IDL2.Principal
  });
  const upload_chunk_result = chunk_hash;
  return IDL2.Service({
    bitcoin_get_balance: IDL2.Func([bitcoin_get_balance_args], [bitcoin_get_balance_result], []),
    bitcoin_get_block_headers: IDL2.Func([bitcoin_get_block_headers_args], [bitcoin_get_block_headers_result], []),
    bitcoin_get_current_fee_percentiles: IDL2.Func([bitcoin_get_current_fee_percentiles_args], [bitcoin_get_current_fee_percentiles_result], []),
    bitcoin_get_utxos: IDL2.Func([bitcoin_get_utxos_args], [bitcoin_get_utxos_result], []),
    bitcoin_send_transaction: IDL2.Func([bitcoin_send_transaction_args], [], []),
    canister_info: IDL2.Func([canister_info_args], [canister_info_result], []),
    canister_status: IDL2.Func([canister_status_args], [canister_status_result], []),
    clear_chunk_store: IDL2.Func([clear_chunk_store_args], [], []),
    create_canister: IDL2.Func([create_canister_args], [create_canister_result], []),
    delete_canister: IDL2.Func([delete_canister_args], [], []),
    delete_canister_snapshot: IDL2.Func([delete_canister_snapshot_args], [], []),
    deposit_cycles: IDL2.Func([deposit_cycles_args], [], []),
    ecdsa_public_key: IDL2.Func([ecdsa_public_key_args], [ecdsa_public_key_result], []),
    fetch_canister_logs: IDL2.Func([fetch_canister_logs_args], [fetch_canister_logs_result], ["query"]),
    http_request: IDL2.Func([http_request_args], [http_request_result], []),
    install_chunked_code: IDL2.Func([install_chunked_code_args], [], []),
    install_code: IDL2.Func([install_code_args], [], []),
    list_canister_snapshots: IDL2.Func([list_canister_snapshots_args], [list_canister_snapshots_result], []),
    load_canister_snapshot: IDL2.Func([load_canister_snapshot_args], [], []),
    node_metrics_history: IDL2.Func([node_metrics_history_args], [node_metrics_history_result], []),
    provisional_create_canister_with_cycles: IDL2.Func([provisional_create_canister_with_cycles_args], [provisional_create_canister_with_cycles_result], []),
    provisional_top_up_canister: IDL2.Func([provisional_top_up_canister_args], [], []),
    raw_rand: IDL2.Func([], [raw_rand_result], []),
    schnorr_public_key: IDL2.Func([schnorr_public_key_args], [schnorr_public_key_result], []),
    sign_with_ecdsa: IDL2.Func([sign_with_ecdsa_args], [sign_with_ecdsa_result], []),
    sign_with_schnorr: IDL2.Func([sign_with_schnorr_args], [sign_with_schnorr_result], []),
    start_canister: IDL2.Func([start_canister_args], [], []),
    stop_canister: IDL2.Func([stop_canister_args], [], []),
    stored_chunks: IDL2.Func([stored_chunks_args], [stored_chunks_result], []),
    subnet_info: IDL2.Func([subnet_info_args], [subnet_info_result], []),
    take_canister_snapshot: IDL2.Func([take_canister_snapshot_args], [take_canister_snapshot_result], []),
    uninstall_code: IDL2.Func([uninstall_code_args], [], []),
    update_settings: IDL2.Func([update_settings_args], [], []),
    upload_chunk: IDL2.Func([upload_chunk_args], [upload_chunk_result], [])
  });
};
class ActorCallError extends AgentError {
  constructor(canisterId, methodName, type, props) {
    super([
      `Call failed:`,
      `  Canister: ${canisterId.toText()}`,
      `  Method: ${methodName} (${type})`,
      ...Object.getOwnPropertyNames(props).map((n) => `  "${n}": ${JSON.stringify(props[n])}`)
    ].join("\n"));
    this.canisterId = canisterId;
    this.methodName = methodName;
    this.type = type;
    this.props = props;
  }
}
class QueryCallRejectedError extends ActorCallError {
  constructor(canisterId, methodName, result) {
    var _a;
    super(canisterId, methodName, "query", {
      Status: result.status,
      Code: (_a = ReplicaRejectCode[result.reject_code]) !== null && _a !== void 0 ? _a : `Unknown Code "${result.reject_code}"`,
      Message: result.reject_message
    });
    this.result = result;
  }
}
class UpdateCallRejectedError extends ActorCallError {
  constructor(canisterId, methodName, requestId, response, reject_code, reject_message, error_code) {
    super(canisterId, methodName, "update", Object.assign({ "Request ID": toHex(requestId) }, response.body ? Object.assign(Object.assign({}, error_code ? {
      "Error code": error_code
    } : {}), { "Reject code": String(reject_code), "Reject message": reject_message }) : {
      "HTTP status code": response.status.toString(),
      "HTTP status text": response.statusText
    }));
    this.requestId = requestId;
    this.response = response;
    this.reject_code = reject_code;
    this.reject_message = reject_message;
    this.error_code = error_code;
  }
}
const metadataSymbol = Symbol.for("ic-agent-metadata");
class Actor {
  constructor(metadata) {
    this[metadataSymbol] = Object.freeze(metadata);
  }
  /**
   * Get the Agent class this Actor would call, or undefined if the Actor would use
   * the default agent (global.ic.agent).
   * @param actor The actor to get the agent of.
   */
  static agentOf(actor) {
    return actor[metadataSymbol].config.agent;
  }
  /**
   * Get the interface of an actor, in the form of an instance of a Service.
   * @param actor The actor to get the interface of.
   */
  static interfaceOf(actor) {
    return actor[metadataSymbol].service;
  }
  static canisterIdOf(actor) {
    return Principal.from(actor[metadataSymbol].config.canisterId);
  }
  static async install(fields, config) {
    const mode = fields.mode === void 0 ? { install: null } : fields.mode;
    const arg = fields.arg ? [...new Uint8Array(fields.arg)] : [];
    const wasmModule = [...new Uint8Array(fields.module)];
    const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
    await getManagementCanister(config).install_code({
      mode,
      arg,
      wasm_module: wasmModule,
      canister_id: canisterId,
      sender_canister_version: []
    });
  }
  static async createCanister(config, settings) {
    function settingsToCanisterSettings(settings2) {
      return [
        {
          controllers: settings2.controllers ? [settings2.controllers] : [],
          compute_allocation: settings2.compute_allocation ? [settings2.compute_allocation] : [],
          freezing_threshold: settings2.freezing_threshold ? [settings2.freezing_threshold] : [],
          memory_allocation: settings2.memory_allocation ? [settings2.memory_allocation] : [],
          reserved_cycles_limit: [],
          log_visibility: [],
          wasm_memory_limit: []
        }
      ];
    }
    const { canister_id: canisterId } = await getManagementCanister(config || {}).provisional_create_canister_with_cycles({
      amount: [],
      settings: settingsToCanisterSettings(settings || {}),
      specified_id: [],
      sender_canister_version: []
    });
    return canisterId;
  }
  static async createAndInstallCanister(interfaceFactory, fields, config) {
    const canisterId = await this.createCanister(config);
    await this.install(Object.assign({}, fields), Object.assign(Object.assign({}, config), { canisterId }));
    return this.createActor(interfaceFactory, Object.assign(Object.assign({}, config), { canisterId }));
  }
  static createActorClass(interfaceFactory, options) {
    const service = interfaceFactory({ IDL });
    class CanisterActor extends Actor {
      constructor(config) {
        if (!config.canisterId)
          throw new AgentError(`Canister ID is required, but received ${typeof config.canisterId} instead. If you are using automatically generated declarations, this may be because your application is not setting the canister ID in process.env correctly.`);
        const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
        super({
          config: Object.assign(Object.assign(Object.assign({}, DEFAULT_ACTOR_CONFIG), config), { canisterId }),
          service
        });
        for (const [methodName, func] of service._fields) {
          if (options === null || options === void 0 ? void 0 : options.httpDetails) {
            func.annotations.push(ACTOR_METHOD_WITH_HTTP_DETAILS);
          }
          if (options === null || options === void 0 ? void 0 : options.certificate) {
            func.annotations.push(ACTOR_METHOD_WITH_CERTIFICATE);
          }
          this[methodName] = _createActorMethod(this, methodName, func, config.blsVerify);
        }
      }
    }
    return CanisterActor;
  }
  static createActor(interfaceFactory, configuration) {
    if (!configuration.canisterId) {
      throw new AgentError(`Canister ID is required, but received ${typeof configuration.canisterId} instead. If you are using automatically generated declarations, this may be because your application is not setting the canister ID in process.env correctly.`);
    }
    return new (this.createActorClass(interfaceFactory))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @deprecated - use createActor with actorClassOptions instead
   */
  static createActorWithHttpDetails(interfaceFactory, configuration) {
    return new (this.createActorClass(interfaceFactory, { httpDetails: true }))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @param actorClassOptions - options for the actor class extended details to return with the result
   */
  static createActorWithExtendedDetails(interfaceFactory, configuration, actorClassOptions = {
    httpDetails: true,
    certificate: true
  }) {
    return new (this.createActorClass(interfaceFactory, actorClassOptions))(configuration);
  }
}
function decodeReturnValue(types, msg) {
  const returnValues = decode(types, bufferExports.Buffer.from(msg));
  switch (returnValues.length) {
    case 0:
      return void 0;
    case 1:
      return returnValues[0];
    default:
      return returnValues;
  }
}
const DEFAULT_ACTOR_CONFIG = {
  pollingStrategyFactory: defaultStrategy
};
const ACTOR_METHOD_WITH_HTTP_DETAILS = "http-details";
const ACTOR_METHOD_WITH_CERTIFICATE = "certificate";
function _createActorMethod(actor, methodName, func, blsVerify) {
  let caller;
  if (func.annotations.includes("query") || func.annotations.includes("composite_query")) {
    caller = async (options, ...args) => {
      var _a, _b;
      options = Object.assign(Object.assign({}, options), (_b = (_a = actor[metadataSymbol].config).queryTransform) === null || _b === void 0 ? void 0 : _b.call(_a, methodName, args, Object.assign(Object.assign({}, actor[metadataSymbol].config), options)));
      const agent = options.agent || actor[metadataSymbol].config.agent || getDefaultAgent();
      const cid = Principal.from(options.canisterId || actor[metadataSymbol].config.canisterId);
      const arg = encode(func.argTypes, args);
      const result = await agent.query(cid, {
        methodName,
        arg,
        effectiveCanisterId: options.effectiveCanisterId
      });
      const httpDetails = Object.assign(Object.assign({}, result.httpDetails), { requestDetails: result.requestDetails });
      switch (result.status) {
        case "rejected":
          throw new QueryCallRejectedError(cid, methodName, result);
        case "replied":
          return func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS) ? {
            httpDetails,
            result: decodeReturnValue(func.retTypes, result.reply.arg)
          } : decodeReturnValue(func.retTypes, result.reply.arg);
      }
    };
  } else {
    caller = async (options, ...args) => {
      var _a, _b;
      options = Object.assign(Object.assign({}, options), (_b = (_a = actor[metadataSymbol].config).callTransform) === null || _b === void 0 ? void 0 : _b.call(_a, methodName, args, Object.assign(Object.assign({}, actor[metadataSymbol].config), options)));
      const agent = options.agent || actor[metadataSymbol].config.agent || getDefaultAgent();
      const { canisterId, effectiveCanisterId, pollingStrategyFactory } = Object.assign(Object.assign(Object.assign({}, DEFAULT_ACTOR_CONFIG), actor[metadataSymbol].config), options);
      const cid = Principal.from(canisterId);
      const ecid = effectiveCanisterId !== void 0 ? Principal.from(effectiveCanisterId) : cid;
      const arg = encode(func.argTypes, args);
      const { requestId, response, requestDetails } = await agent.call(cid, {
        methodName,
        arg,
        effectiveCanisterId: ecid
      });
      let reply;
      let certificate;
      if (response.body && response.body.certificate) {
        if (agent.rootKey == null) {
          throw new Error("Agent is missing root key");
        }
        const cert = response.body.certificate;
        certificate = await Certificate.create({
          certificate: bufFromBufLike(cert),
          rootKey: agent.rootKey,
          canisterId: Principal.from(canisterId),
          blsVerify
        });
        const path = [new TextEncoder().encode("request_status"), requestId];
        const status = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup([...path, "status"])));
        switch (status) {
          case "replied":
            reply = lookupResultToBuffer(certificate.lookup([...path, "reply"]));
            break;
          case "rejected": {
            const rejectCode = new Uint8Array(lookupResultToBuffer(certificate.lookup([...path, "reject_code"])))[0];
            const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup([...path, "reject_message"])));
            const error_code_buf = lookupResultToBuffer(certificate.lookup([...path, "error_code"]));
            const error_code = error_code_buf ? new TextDecoder().decode(error_code_buf) : void 0;
            throw new UpdateCallRejectedError(cid, methodName, requestId, response, rejectCode, rejectMessage, error_code);
          }
        }
      } else if (response.body && "reject_message" in response.body) {
        const { reject_code, reject_message, error_code } = response.body;
        throw new UpdateCallRejectedError(cid, methodName, requestId, response, reject_code, reject_message, error_code);
      }
      if (response.status === 202) {
        const pollStrategy = pollingStrategyFactory();
        const response2 = await pollForResponse(agent, ecid, requestId, pollStrategy, blsVerify);
        certificate = response2.certificate;
        reply = response2.reply;
      }
      const shouldIncludeHttpDetails = func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS);
      const shouldIncludeCertificate = func.annotations.includes(ACTOR_METHOD_WITH_CERTIFICATE);
      const httpDetails = Object.assign(Object.assign({}, response), { requestDetails });
      if (reply !== void 0) {
        if (shouldIncludeHttpDetails && shouldIncludeCertificate) {
          return {
            httpDetails,
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeCertificate) {
          return {
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeHttpDetails) {
          return {
            httpDetails,
            result: decodeReturnValue(func.retTypes, reply)
          };
        }
        return decodeReturnValue(func.retTypes, reply);
      } else if (func.retTypes.length === 0) {
        return shouldIncludeHttpDetails ? {
          httpDetails: response,
          result: void 0
        } : void 0;
      } else {
        throw new Error(`Call was returned undefined, but type [${func.retTypes.join(",")}].`);
      }
    };
  }
  const handler = (...args) => caller({}, ...args);
  handler.withOptions = (options) => (...args) => caller(options, ...args);
  return handler;
}
function getManagementCanister(config) {
  function transform(methodName, args) {
    if (config.effectiveCanisterId) {
      return { effectiveCanisterId: Principal.from(config.effectiveCanisterId) };
    }
    const first = args[0];
    let effectiveCanisterId = Principal.fromHex("");
    if (first && typeof first === "object" && first.target_canister && methodName === "install_chunked_code") {
      effectiveCanisterId = Principal.from(first.target_canister);
    }
    if (first && typeof first === "object" && first.canister_id) {
      effectiveCanisterId = Principal.from(first.canister_id);
    }
    return { effectiveCanisterId };
  }
  return Actor.createActor(managementCanisterIdl, Object.assign(Object.assign(Object.assign({}, config), { canisterId: Principal.fromHex("") }), {
    callTransform: transform,
    queryTransform: transform
  }));
}
const idlFactory = ({ IDL: IDL2 }) => {
  const Principal2 = IDL2.Vec(IDL2.Nat8);
  const String2 = IDL2.Text;
  const Address = IDL2.Text;
  const GetAddressResponse = IDL2.Variant({ "Ok": Address, "Err": IDL2.Text });
  const GetPrincipalResponse = IDL2.Variant({
    "Ok": Principal2,
    "Err": IDL2.Text
  });
  const PublicKey = IDL2.Vec(IDL2.Nat8);
  const SessionKey = PublicKey;
  const Timestamp = IDL2.Nat64;
  const Delegation2 = IDL2.Record({
    "pubkey": PublicKey,
    "targets": IDL2.Opt(IDL2.Vec(IDL2.Principal)),
    "expiration": Timestamp
  });
  const SignedDelegation = IDL2.Record({
    "signature": IDL2.Vec(IDL2.Nat8),
    "delegation": Delegation2
  });
  const GetDelegationResponse = IDL2.Variant({
    "Ok": SignedDelegation,
    "Err": IDL2.Text
  });
  const SiwbSignature = IDL2.Text;
  const PublickeyHex = IDL2.Text;
  const SignMessageType = IDL2.Variant({
    "Bip322Simple": IDL2.Null,
    "ECDSA": IDL2.Null
  });
  const CanisterPublicKey = PublicKey;
  const LoginDetails = IDL2.Record({
    "user_canister_pubkey": CanisterPublicKey,
    "expiration": Timestamp
  });
  const LoginResponse = IDL2.Variant({ "Ok": LoginDetails, "Err": IDL2.Text });
  const SiwbMessage = IDL2.Text;
  const PrepareLoginResponse = IDL2.Variant({
    "Ok": SiwbMessage,
    "Err": IDL2.Text
  });
  return IDL2.Service({
    "get_address": IDL2.Func(
      [Principal2, String2],
      [GetAddressResponse],
      ["query"]
    ),
    "get_caller_address": IDL2.Func(
      [IDL2.Opt(String2)],
      [GetAddressResponse],
      ["query"]
    ),
    "get_principal": IDL2.Func([Address], [GetPrincipalResponse], ["query"]),
    "siwb_get_delegation": IDL2.Func(
      [Address, SessionKey, Timestamp],
      [GetDelegationResponse],
      ["query"]
    ),
    "siwb_login": IDL2.Func(
      [SiwbSignature, Address, PublickeyHex, SessionKey, SignMessageType],
      [LoginResponse],
      []
    ),
    "siwb_prepare_login": IDL2.Func([Address], [PrepareLoginResponse], [])
  });
};
const idlFactoryBTC = ({ IDL: IDL2 }) => {
  const Error2 = IDL2.Variant({
    "InvalidAmount": IDL2.Null,
    "TemporarilyUnavailable": IDL2.Null,
    "AlreadyProcessed": IDL2.Null,
    "TransactionFailed": IDL2.Null,
    "Unauthorized": IDL2.Null,
    "Other": IDL2.Text,
    "AddressNotFound": IDL2.Null,
    "InProgress": IDL2.Null,
    "InsufficientFunds": IDL2.Null
  });
  const Result_1 = IDL2.Variant({ "ok": IDL2.Nat, "err": Error2 });
  const ConvertArgs = IDL2.Record({
    "amount": IDL2.Nat64,
    "btc_address": IDL2.Text,
    "password": IDL2.Text
  });
  const Result = IDL2.Variant({ "ok": IDL2.Text, "err": Error2 });
  const BitcoinAddress = IDL2.Text;
  const Result_4 = IDL2.Variant({ "ok": BitcoinAddress, "err": Error2 });
  const Result_3 = IDL2.Variant({ "ok": IDL2.Nat64, "err": Error2 });
  const Utxo = IDL2.Record({
    "height": IDL2.Nat32,
    "value": IDL2.Nat64,
    "outpoint": IDL2.Record({ "txid": IDL2.Vec(IDL2.Nat8), "vout": IDL2.Nat32 })
  });
  const Result_2 = IDL2.Variant({ "ok": IDL2.Vec(Utxo), "err": Error2 });
  const TimerId = IDL2.Nat;
  const TransferBetweenSubaccountsArgs = IDL2.Record({
    "to": IDL2.Principal,
    "from": IDL2.Principal,
    "memo": IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    "amount": IDL2.Nat,
    "password": IDL2.Text
  });
  const Account = IDL2.Record({
    "owner": IDL2.Principal,
    "subaccount": IDL2.Opt(IDL2.Vec(IDL2.Nat8))
  });
  const TransferCkbtcArgs = IDL2.Record({
    "to": Account,
    "from": IDL2.Principal,
    "memo": IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    "amount": IDL2.Nat
  });
  const CkBtcConverter = IDL2.Service({
    "check_ckbtc_balance": IDL2.Func(
      [IDL2.Opt(IDL2.Principal)],
      [Result_1],
      ["composite_query"]
    ),
    "convert_ckbtc_to_btc": IDL2.Func([ConvertArgs], [Result], []),
    "emergency_withdraw_all_ckbtc": IDL2.Func([], [Result], []),
    "getOwner": IDL2.Func([], [IDL2.Principal], ["query"]),
    "get_btc_deposit_address": IDL2.Func(
      [IDL2.Opt(IDL2.Principal)],
      [Result_4],
      []
    ),
    "get_cached_address": IDL2.Func(
      [IDL2.Opt(IDL2.Principal)],
      [Result_4],
      ["query"]
    ),
    "get_conversion_fee": IDL2.Func([IDL2.Nat64], [Result_3], []),
    "get_deposit_fee": IDL2.Func([], [Result_3], []),
    "get_known_utxos": IDL2.Func(
      [IDL2.Opt(IDL2.Principal)],
      [Result_2],
      ["composite_query"]
    ),
    "get_params": IDL2.Func(
      [],
      [
        IDL2.Record({
          "tokenRegistryCanisterId": IDL2.Principal,
          "ledgerCanisterId": IDL2.Principal,
          "minterCanisterId": IDL2.Principal
        })
      ],
      ["query"]
    ),
    "get_registered_users_count": IDL2.Func([], [IDL2.Nat], ["query"]),
    "get_timer_status": IDL2.Func(
      [],
      [
        IDL2.Record({
          "currentIntervalSeconds": IDL2.Opt(IDL2.Nat),
          "timerId": IDL2.Opt(TimerId),
          "isRunning": IDL2.Bool
        })
      ],
      ["query"]
    ),
    "initialize_timer": IDL2.Func([], [Result], []),
    "is_user_registered": IDL2.Func([IDL2.Principal], [IDL2.Bool], ["query"]),
    "manual_update_all_balances": IDL2.Func([], [Result], []),
    "set_params": IDL2.Func(
      [
        IDL2.Record({
          "tokenRegistryCanisterId": IDL2.Opt(IDL2.Principal),
          "ledgerCanisterId": IDL2.Opt(IDL2.Principal),
          "minterCanisterId": IDL2.Opt(IDL2.Principal)
        })
      ],
      [Result],
      []
    ),
    "start_periodic_balance_update": IDL2.Func([IDL2.Nat], [Result], []),
    "stop_periodic_balance_update": IDL2.Func([], [Result], []),
    "transferOwnership": IDL2.Func([IDL2.Principal], [Result], []),
    "transfer_between_subaccounts": IDL2.Func(
      [TransferBetweenSubaccountsArgs],
      [Result_1],
      []
    ),
    "transfer_from_ckbtc": IDL2.Func([TransferCkbtcArgs], [Result_1], []),
    "update_ckbtc_balance": IDL2.Func([], [Result], []),
    "whoami": IDL2.Func([], [IDL2.Principal], ["query"])
  });
  return CkBtcConverter;
};
const ModelContractidlFactory = ({ IDL: IDL2 }) => {
  const Result_1 = IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text });
  const Result_30 = IDL2.Variant({
    "ok": IDL2.Record({
      "lpTokens": IDL2.Nat,
      "tokensUsed": IDL2.Nat,
      "btcUsed": IDL2.Nat
    }),
    "err": IDL2.Text
  });
  const Result_12 = IDL2.Variant({ "ok": IDL2.Text, "err": IDL2.Text });
  const Result_29 = IDL2.Variant({
    "ok": IDL2.Record({ "burnedAmount": IDL2.Nat }),
    "err": IDL2.Text
  });
  const BurnResult = IDL2.Record({
    "releaseAmount": IDL2.Nat,
    "burnAmount": IDL2.Nat
  });
  const Result_28 = IDL2.Variant({ "ok": BurnResult, "err": IDL2.Text });
  const BurnResultV2 = IDL2.Record({
    "burnAmount": IDL2.Nat,
    "prizePoolAmount": IDL2.Nat,
    "lpRewardAmount": IDL2.Nat,
    "nodeRewardAmount": IDL2.Nat
  });
  const Result_27 = IDL2.Variant({ "ok": BurnResultV2, "err": IDL2.Text });
  const Result_7 = IDL2.Variant({ "ok": IDL2.Nat, "err": IDL2.Text });
  const CreateTokenArgs = IDL2.Record({
    "name": IDL2.Text,
    "description": IDL2.Opt(IDL2.Text),
    "singleMintAmount": IDL2.Opt(IDL2.Nat),
    "iconUrl": IDL2.Opt(IDL2.Text),
    "symbol": IDL2.Text
  });
  const Result_26 = IDL2.Variant({ "ok": IDL2.Principal, "err": IDL2.Text });
  const Result_25 = IDL2.Variant({
    "ok": IDL2.Vec(
      IDL2.Record({ "tokenCid": IDL2.Principal, "recoveredCycles": IDL2.Nat })
    ),
    "err": IDL2.Text
  });
  const Result_24 = IDL2.Variant({
    "ok": IDL2.Record({
      "tokenCid": IDL2.Principal,
      "recoveredCycles": IDL2.Nat
    }),
    "err": IDL2.Text
  });
  const Result_23 = IDL2.Variant({
    "ok": IDL2.Record({ "depositedAmount": IDL2.Nat, "poolTotal": IDL2.Nat }),
    "err": IDL2.Text
  });
  const Result_19 = IDL2.Variant({
    "ok": IDL2.Vec(IDL2.Tuple(IDL2.Principal, IDL2.Nat)),
    "err": IDL2.Text
  });
  const Time = IDL2.Int;
  const Release = IDL2.Record({
    "tokenCid": IDL2.Principal,
    "amount": IDL2.Nat,
    "releaseTime": Time
  });
  const LiquidityPool = IDL2.Record({
    "tokenReserve": IDL2.Nat,
    "totalLPTokens": IDL2.Nat,
    "tokenCid": IDL2.Principal,
    "createdAt": Time,
    "lastUpdated": Time,
    "tokenFeesPaid": IDL2.Nat,
    "sellTxCount": IDL2.Nat,
    "volume": IDL2.Nat,
    "btcReserve": IDL2.Nat,
    "buyTxCount": IDL2.Nat,
    "btcFeesPaid": IDL2.Nat
  });
  const Result_22 = IDL2.Variant({ "ok": IDL2.Float64, "err": IDL2.Text });
  const AmmTransactionType = IDL2.Variant({
    "AddLiquidity": IDL2.Null,
    "SwapTokenToBtc": IDL2.Null,
    "SwapBtcToToken": IDL2.Null,
    "RemoveLiquidity": IDL2.Null
  });
  const AmmTradeRecord = IDL2.Record({
    "id": IDL2.Nat,
    "lpTokens": IDL2.Opt(IDL2.Nat),
    "tradeType": AmmTransactionType,
    "tokenCid": IDL2.Principal,
    "trader": IDL2.Principal,
    "tokenAmount": IDL2.Nat,
    "timestamp": Time,
    "price": IDL2.Float64,
    "btcAmount": IDL2.Nat
  });
  const PaginationResult_3 = IDL2.Record({
    "total": IDL2.Nat,
    "offset": IDL2.Nat,
    "limit": IDL2.Nat,
    "items": IDL2.Vec(AmmTradeRecord)
  });
  const BK2Group1Reward = IDL2.Record({
    "user": IDL2.Principal,
    "timestamp": IDL2.Nat,
    "amount": IDL2.Nat
  });
  const PaginationResult_7 = IDL2.Record({
    "total": IDL2.Nat,
    "offset": IDL2.Nat,
    "limit": IDL2.Nat,
    "items": IDL2.Vec(BK2Group1Reward)
  });
  const LPTokenHolder = IDL2.Record({
    "lpTokens": IDL2.Nat,
    "user": IDL2.Principal
  });
  const Bk2AddrACacheEntry = IDL2.Record({
    "tokenCid": IDL2.Principal,
    "address": IDL2.Principal,
    "amount": IDL2.Nat
  });
  const Result_20 = IDL2.Variant({
    "ok": IDL2.Record({
      "inEntries": IDL2.Vec(Bk2AddrACacheEntry),
      "outEntries": IDL2.Vec(Bk2AddrACacheEntry)
    }),
    "err": IDL2.Text
  });
  const DailyMidnightPriceRecord = IDL2.Record({
    "recordedAt": Time,
    "price": IDL2.Float64,
    "dayIndex": IDL2.Nat
  });
  const BK2RewardTokenType = IDL2.Variant({
    "BK2": IDL2.Null,
    "BTC": IDL2.Null
  });
  const BK2RewardType = IDL2.Variant({
    "LpReward": IDL2.Null,
    "NewLpReward": IDL2.Null,
    "DynamicDividend": IDL2.Null
  });
  const BK2Reward = IDL2.Record({
    "rewardTokenType": BK2RewardTokenType,
    "rewardType": BK2RewardType,
    "timestamp": IDL2.Nat,
    "amount": IDL2.Nat
  });
  const PaginationResult_6 = IDL2.Record({
    "total": IDL2.Nat,
    "offset": IDL2.Nat,
    "limit": IDL2.Nat,
    "items": IDL2.Vec(BK2Reward)
  });
  const TimerId = IDL2.Nat;
  const Income = IDL2.Record({
    "from": IDL2.Principal,
    "timestamp": IDL2.Nat,
    "amount": IDL2.Float64
  });
  const Candle = IDL2.Record({
    "low": IDL2.Float64,
    "high": IDL2.Float64,
    "close": IDL2.Float64,
    "open": IDL2.Float64,
    "time": IDL2.Nat,
    "volume": IDL2.Nat
  });
  const Result_18 = IDL2.Variant({ "ok": IDL2.Vec(Candle), "err": IDL2.Text });
  const LiquidityPoolBtcStatisticsExtended = IDL2.Record({
    "removeBtcAmount": IDL2.Nat,
    "openingPrice": IDL2.Float64,
    "highestPrice": IDL2.Float64,
    "lowestPrice": IDL2.Float64,
    "addBtcAmount": IDL2.Nat
  });
  const PaginationResult_5 = IDL2.Record({
    "total": IDL2.Nat,
    "offset": IDL2.Nat,
    "limit": IDL2.Nat,
    "items": IDL2.Vec(LPTokenHolder)
  });
  const Result_17 = IDL2.Variant({
    "ok": PaginationResult_5,
    "err": IDL2.Text
  });
  const Result_16 = IDL2.Variant({
    "ok": IDL2.Record({
      "cityFee": IDL2.Nat,
      "feeReceiver": IDL2.Principal,
      "bridgeManager": IDL2.Principal,
      "platformCoinName": IDL2.Text,
      "createTokenCycles": IDL2.Nat,
      "ckBtcConverter": IDL2.Principal,
      "launchFee": IDL2.Nat
    }),
    "err": IDL2.Text
  });
  const RewardStatistics = IDL2.Record({
    "btcClaimable": IDL2.Nat,
    "btcAll": IDL2.Nat,
    "bk2Claimable": IDL2.Nat,
    "bk2All": IDL2.Nat
  });
  const TokenHolder = IDL2.Record({
    "balance": IDL2.Nat,
    "user": IDL2.Principal
  });
  const PaginationResult_4 = IDL2.Record({
    "total": IDL2.Nat,
    "offset": IDL2.Nat,
    "limit": IDL2.Nat,
    "items": IDL2.Vec(TokenHolder)
  });
  const Result_15 = IDL2.Variant({
    "ok": PaginationResult_4,
    "err": IDL2.Text
  });
  const Subaccount = IDL2.Vec(IDL2.Nat8);
  const Account = IDL2.Record({
    "owner": IDL2.Principal,
    "subaccount": IDL2.Opt(Subaccount)
  });
  const TokenType = IDL2.Variant({
    "SRC20": IDL2.Null,
    "ICRC": IDL2.Null,
    "BRC20": IDL2.Null
  });
  const TokenState = IDL2.Variant({
    "Disabled": IDL2.Null,
    "Trading": IDL2.Null,
    "Funding": IDL2.Null
  });
  const TokenInfo = IDL2.Record({
    "id": IDL2.Nat,
    "fee": IDL2.Nat,
    "creator": IDL2.Principal,
    "decimals": IDL2.Nat8,
    "minting_account": IDL2.Opt(Account),
    "name": IDL2.Text,
    "collateral": IDL2.Nat,
    "description": IDL2.Opt(IDL2.Text),
    "min_burn_amount": IDL2.Nat,
    "max_supply": IDL2.Nat,
    "tokenType": IDL2.Opt(TokenType),
    "iconUrl": IDL2.Opt(IDL2.Text),
    "created_time": Time,
    "symbol": IDL2.Text,
    "canisterId": IDL2.Principal,
    "tokenState": TokenState
  });
  const TokenInfoExtended = IDL2.Record({
    "tradingVolume": IDL2.Nat,
    "marketcap": IDL2.Nat,
    "kline7d": IDL2.Opt(IDL2.Vec(Candle)),
    "sellTxCount": IDL2.Nat,
    "price1h": IDL2.Float64,
    "price5m": IDL2.Float64,
    "price6h": IDL2.Float64,
    "buyTxCount": IDL2.Nat,
    "tokenInfo": TokenInfo,
    "price": IDL2.Float64,
    "price24h": IDL2.Float64,
    "fundingPercent": IDL2.Float64,
    "holderCount": IDL2.Nat
  });
  const PaginationResult = IDL2.Record({
    "total": IDL2.Nat,
    "offset": IDL2.Nat,
    "limit": IDL2.Nat,
    "items": IDL2.Vec(TokenInfoExtended)
  });
  const TradeType = IDL2.Variant({ "Buy": IDL2.Null, "Sell": IDL2.Null });
  const TradeRecord = IDL2.Record({
    "id": IDL2.Nat,
    "tradeType": TradeType,
    "tokenCid": IDL2.Principal,
    "trader": IDL2.Principal,
    "tokenAmount": IDL2.Nat,
    "timestamp": Time,
    "price": IDL2.Float64,
    "btcAmount": IDL2.Nat
  });
  const PaginationResult_1 = IDL2.Record({
    "total": IDL2.Nat,
    "offset": IDL2.Nat,
    "limit": IDL2.Nat,
    "items": IDL2.Vec(TradeRecord)
  });
  const UserTokenBalance = IDL2.Record({
    "balance": IDL2.Nat,
    "tokenInfoExtended": TokenInfoExtended
  });
  const LiquidityPosition = IDL2.Record({
    "feeEarningsTokens": IDL2.Nat,
    "lpTokens": IDL2.Nat,
    "providedBtc": IDL2.Nat,
    "sharePercent": IDL2.Float64,
    "tokenInfoExtended": TokenInfoExtended,
    "feeEarningsBtc": IDL2.Nat,
    "providedTokens": IDL2.Nat
  });
  const PaginationResult_2 = IDL2.Record({
    "total": IDL2.Nat,
    "offset": IDL2.Nat,
    "limit": IDL2.Nat,
    "items": IDL2.Vec(LiquidityPosition)
  });
  const Result_14 = IDL2.Variant({
    "ok": PaginationResult_2,
    "err": IDL2.Text
  });
  const VoteRecord = IDL2.Record({
    "tokenCid": IDL2.Principal,
    "voter": IDL2.Principal,
    "addr": IDL2.Principal,
    "yesOrNo": IDL2.Bool,
    "timestamp": IDL2.Nat,
    "amount": IDL2.Nat
  });
  const Result_13 = IDL2.Variant({
    "ok": IDL2.Vec(VoteRecord),
    "err": IDL2.Text
  });
  const Result_11 = IDL2.Variant({
    "ok": IDL2.Record({
      "lpTokens": IDL2.Nat,
      "btcRequired": IDL2.Nat,
      "tokensRequired": IDL2.Nat
    }),
    "err": IDL2.Text
  });
  const Result_10 = IDL2.Variant({
    "ok": IDL2.Record({
      "usdPrice": IDL2.Float64,
      "platformCoinAmount": IDL2.Nat,
      "btcPrice": IDL2.Float64,
      "platformCoinPrice": IDL2.Float64
    }),
    "err": IDL2.Text
  });
  const Result_9 = IDL2.Variant({
    "ok": IDL2.Record({
      "btcOut": IDL2.Nat,
      "tokensOut": IDL2.Nat,
      "lpTokensBurned": IDL2.Nat
    }),
    "err": IDL2.Text
  });
  const Result_8 = IDL2.Variant({
    "ok": IDL2.Record({ "tokenAmount": IDL2.Nat, "btcAmount": IDL2.Nat }),
    "err": IDL2.Text
  });
  const Result_6 = IDL2.Variant({ "ok": IDL2.Bool, "err": IDL2.Text });
  const Result_4 = IDL2.Variant({
    "ok": IDL2.Record({ "transferredAmount": IDL2.Nat }),
    "err": IDL2.Text
  });
  const TokenInfoUpdate = IDL2.Record({
    "name": IDL2.Opt(IDL2.Text),
    "description": IDL2.Opt(IDL2.Text),
    "max_supply": IDL2.Opt(IDL2.Nat),
    "tokenType": IDL2.Opt(TokenType),
    "iconUrl": IDL2.Opt(IDL2.Text),
    "symbol": IDL2.Opt(IDL2.Text)
  });
  const Result_3 = IDL2.Variant({
    "ok": IDL2.Record({ "cityFee": IDL2.Nat, "launchFee": IDL2.Nat }),
    "err": IDL2.Text
  });
  const PasswordError = IDL2.Record({
    "code": IDL2.Nat,
    "message": IDL2.Text,
    "maxFails": IDL2.Nat,
    "failCount": IDL2.Nat
  });
  const Result_2 = IDL2.Variant({ "ok": IDL2.Null, "err": PasswordError });
  const Result = IDL2.Variant({
    "ok": IDL2.Record({ "withdrawnAmount": IDL2.Nat }),
    "err": IDL2.Text
  });
  const TokenRegistry = IDL2.Service({
    "addBk2AddLpWhitelist": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "addBk2LiquidityAs56Share": IDL2.Func(
      [
        IDL2.Record({
          "minLpTokens": IDL2.Nat,
          "account": IDL2.Principal,
          "btcAmount": IDL2.Nat,
          "password": IDL2.Text
        })
      ],
      [Result_30],
      []
    ),
    "addBridgeTxRecord": IDL2.Func([IDL2.Text], [], []),
    "addFeatureWhitelist": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "addLiquidity": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "password": IDL2.Text,
          "minLpTokens": IDL2.Nat,
          "maxTokenAmount": IDL2.Nat,
          "btcAmount": IDL2.Nat
        })
      ],
      [Result_30],
      []
    ),
    "addPasswordWhitelist": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "addToBlacklist": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "bindInviteCode": IDL2.Func([IDL2.Text], [Result_12], []),
    "bindInviteCodeByOwner": IDL2.Func(
      [
        IDL2.Record({
          "inviter": IDL2.Opt(IDL2.Principal),
          "code": IDL2.Text,
          "user": IDL2.Principal
        })
      ],
      [Result_12],
      []
    ),
    "bindNewInviteCodeByOwner": IDL2.Func(
      [
        IDL2.Record({
          "inviter": IDL2.Opt(IDL2.Principal),
          "code": IDL2.Text,
          "user": IDL2.Principal
        })
      ],
      [Result_12],
      []
    ),
    "bridgeInscriptionToken": IDL2.Func(
      [
        IDL2.Record({
          "ticker": IDL2.Text,
          "recipient": IDL2.Principal,
          "description": IDL2.Opt(IDL2.Text),
          "tokenName": IDL2.Text,
          "tokenType": IDL2.Text,
          "btcTx": IDL2.Text,
          "amount": IDL2.Nat,
          "iconUrl": IDL2.Opt(IDL2.Text)
        })
      ],
      [IDL2.Nat],
      []
    ),
    "burnBk2InsuranceVaultTokens": IDL2.Func([], [Result_29], []),
    "burnBk2TokenPool": IDL2.Func(
      [IDL2.Record({ "amount": IDL2.Nat })],
      [Result_28],
      []
    ),
    "burnBk2TokenPoolV2": IDL2.Func(
      [IDL2.Record({ "amount": IDL2.Nat })],
      [Result_27],
      []
    ),
    "burnPlatformCoinTokens": IDL2.Func(
      [IDL2.Record({ "usdValue": IDL2.Float64, "cardID": IDL2.Text })],
      [Result_7],
      []
    ),
    "buyToken": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "password": IDL2.Text,
          "btcAmount": IDL2.Nat
        })
      ],
      [Result_7],
      []
    ),
    "calculateFee": IDL2.Func(
      [IDL2.Record({ "btcAmount": IDL2.Nat })],
      [IDL2.Nat],
      ["query"]
    ),
    "claimBk2DynamicDividendBtc": IDL2.Func(
      [IDL2.Record({ "password": IDL2.Text })],
      [Result_7],
      []
    ),
    "claimBk2LpReward": IDL2.Func(
      [IDL2.Record({ "password": IDL2.Text })],
      [Result_7],
      []
    ),
    "claimRewards": IDL2.Func(
      [IDL2.Record({ "password": IDL2.Text })],
      [Result_7],
      []
    ),
    "clearAllUserPasswords": IDL2.Func([], [Result_7], []),
    "clearUserPassword": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Principal })],
      [Result_1],
      []
    ),
    "createBk2ModelToken": IDL2.Func([CreateTokenArgs], [Result_26], []),
    "createBkModelToken": IDL2.Func([CreateTokenArgs], [Result_26], []),
    "createToken": IDL2.Func([CreateTokenArgs], [Result_26], []),
    "deleteAllTokens": IDL2.Func([], [Result_25], []),
    "deleteToken": IDL2.Func([IDL2.Principal], [Result_24], []),
    "depositBk2ExtraReferralRewardToken": IDL2.Func(
      [IDL2.Record({ "amount": IDL2.Nat })],
      [Result_23],
      []
    ),
    "depositCyclesToThis": IDL2.Func([], [], []),
    "depositCyclesToToken": IDL2.Func(
      [IDL2.Record({ "tokenCid": IDL2.Principal, "cyclesAmount": IDL2.Nat })],
      [Result_1],
      []
    ),
    "enableAutoWithdrawPlatformRewards": IDL2.Func(
      [IDL2.Record({ "seconds": IDL2.Nat, "enable": IDL2.Bool })],
      [Result_12],
      []
    ),
    "enableDailyMidnightPriceRecorder": IDL2.Func(
      [IDL2.Record({ "enable": IDL2.Bool })],
      [Result_12],
      []
    ),
    "estimateProfitTaxOnSell": IDL2.Func(
      [
        IDL2.Record({
          "user": IDL2.Principal,
          "sellPrice": IDL2.Float64,
          "outputBtc": IDL2.Nat
        })
      ],
      [
        IDL2.Record({
          "taxableAmount": IDL2.Nat,
          "remainingPrincipal": IDL2.Nat,
          "slippageOprationFeeAmount": IDL2.Nat,
          "sellInsuranceVaultAmount": IDL2.Nat,
          "sellInsuranceVaultRate": IDL2.Nat,
          "estimatedNetBtc": IDL2.Nat,
          "profitTaxAmount": IDL2.Nat,
          "slippageNodeFeeAmount": IDL2.Nat
        })
      ],
      ["query"]
    ),
    "getAllTokenCyclesBalance": IDL2.Func([], [Result_19], []),
    "getAllUserReleaseRecords": IDL2.Func([], [IDL2.Vec(Release)], ["query"]),
    "getAmmFeeRates": IDL2.Func(
      [],
      [
        IDL2.Record({
          "lpFeeRate": IDL2.Float64,
          "platformFeeRate": IDL2.Float64,
          "totalFeeRate": IDL2.Float64
        })
      ],
      ["query"]
    ),
    "getAmmPoolInfo": IDL2.Func(
      [IDL2.Principal],
      [IDL2.Opt(LiquidityPool)],
      ["query"]
    ),
    "getAmmPrice": IDL2.Func([IDL2.Principal], [Result_22], ["query"]),
    "getAmmTradeHistory": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [PaginationResult_3],
      ["query"]
    ),
    "getAvailablePlatformRewards": IDL2.Func([], [IDL2.Float64], ["query"]),
    "getAvailableRewards": IDL2.Func([], [IDL2.Float64], ["query"]),
    "getBK2Group1Reward": IDL2.Func(
      [
        IDL2.Record({
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [PaginationResult_7],
      ["query"]
    ),
    "getBK2LpHolders": IDL2.Func([], [IDL2.Vec(LPTokenHolder)], ["query"]),
    "getBk2AddBtcCache": IDL2.Func([], [Result_19], []),
    "getBk2AddLpMinAmount": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getBk2AddLpWhitelist": IDL2.Func([], [IDL2.Vec(IDL2.Principal)], ["query"]),
    "getBk2AddrACache": IDL2.Func([], [Result_20], []),
    "getBk2AddrBtcMarketCache": IDL2.Func([], [Result_20], []),
    "getBk2BtcMilestoneRecords": IDL2.Func(
      [],
      [
        IDL2.Record({
          "btcReserve3Btc": IDL2.Bool,
          "tokenReserve21W": IDL2.Bool
        })
      ],
      ["query"]
    ),
    "getBk2BurnRates": IDL2.Func(
      [],
      [
        IDL2.Record({
          "prizePoolRate": IDL2.Nat,
          "blackHoleRate": IDL2.Nat,
          "lpRewardRate": IDL2.Nat,
          "newLpRewardRate": IDL2.Nat,
          "nodeRewardRate": IDL2.Nat
        })
      ],
      ["query"]
    ),
    "getBk2BurnTotals": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getBk2CoFounderAddress": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2CoinName": IDL2.Func([], [IDL2.Text], ["query"]),
    "getBk2DesignatedAddressA": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2DesignatedAddressBtcMarket": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2OtherTransferConfig": IDL2.Func(
      [],
      [
        IDL2.Record({
          "fixedBtcAmount": IDL2.Nat,
          "taxAddress": IDL2.Opt(IDL2.Principal),
          "rankAddress": IDL2.Opt(IDL2.Principal)
        })
      ],
      ["query"]
    ),
    "getBk2OtherTransferRanks": IDL2.Func(
      [IDL2.Record({ "offset": IDL2.Nat, "limit": IDL2.Nat })],
      [
        IDL2.Record({
          "total": IDL2.Nat,
          "items": IDL2.Vec(
            IDL2.Record({
              "user": IDL2.Principal,
              "rank": IDL2.Nat,
              "amount": IDL2.Nat,
              "timestamp": IDL2.Nat
            })
          )
        })
      ],
      ["query"]
    ),
    "getBk2DynamicDividendRates": IDL2.Func([], [IDL2.Vec(IDL2.Nat)], ["query"]),
    "getBk2DynamicDividendRemainingClaim": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2DynamicDividendRemainingReceiver": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2EcosystemConstructionAddress": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2ExtraReferralRewardTokenTotal": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getBk2GroupAddress1": IDL2.Func([], [IDL2.Opt(IDL2.Principal)], ["query"]),
    "getBk2GroupOurFundAddress": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2GroupRewardAddress1": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2InsuranceVaultAddress": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2LatestMidnightPrice": IDL2.Func(
      [],
      [IDL2.Opt(DailyMidnightPriceRecord)],
      ["query"]
    ),
    "getBk2LpReferralRewardTokenAmount": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getBk2LpRewardAddress": IDL2.Func([], [IDL2.Opt(IDL2.Principal)], ["query"]),
    "getBk2LpRewardRecords": IDL2.Func(
      [
        IDL2.Record({
          "user": IDL2.Opt(IDL2.Principal),
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [PaginationResult_6],
      ["query"]
    ),
    "getBk2LpTotalBtc": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Opt(IDL2.Principal) })],
      [IDL2.Nat],
      ["query"]
    ),
    "getBk2Milestones": IDL2.Func(
      [],
      [
        IDL2.Record({
          "tokenReserve21W": IDL2.Bool,
          "milestone130Btc": IDL2.Bool,
          "milestone10Btc": IDL2.Bool,
          "milestone100Btc": IDL2.Bool,
          "milestone30Btc": IDL2.Bool,
          "milestone50Btc": IDL2.Bool,
          "milestone3Btc": IDL2.Bool,
          "milestone70Btc": IDL2.Bool
        })
      ],
      ["query"]
    ),
    "getBk2NodeRewardAddress": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2OperatorFeeReceiver": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2Owner": IDL2.Func([], [IDL2.Opt(IDL2.Principal)], ["query"]),
    "getBk2PrizePoolAddress": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2ProfitTaxReceiver": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2RemoveLpBtcReceived": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Opt(IDL2.Principal) })],
      [IDL2.Nat],
      ["query"]
    ),
    "getBk2RewardRecords": IDL2.Func(
      [
        IDL2.Record({
          "user": IDL2.Opt(IDL2.Principal),
          "rewardTokenType": IDL2.Opt(BK2RewardTokenType),
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat),
          "rewardType": IDL2.Opt(BK2RewardType)
        })
      ],
      [PaginationResult_6],
      ["query"]
    ),
    "getBk2RootInviterAddress": IDL2.Func(
      [],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getBk2SellInsuranceVaultThreshold": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getBk2SlippageFeeRates": IDL2.Func(
      [],
      [
        IDL2.Record({
          "operationRate": IDL2.Nat,
          "profitTaxRate": IDL2.Nat,
          "nodeRate": IDL2.Nat
        })
      ],
      ["query"]
    ),
    "getBk2TempUserLpCache": IDL2.Func([], [Result_19], []),
    "getBk2TradingEnabled": IDL2.Func([], [IDL2.Bool], ["query"]),
    "getBkBtcFeeReceiver": IDL2.Func([], [IDL2.Opt(IDL2.Principal)], ["query"]),
    "getBkBtcLpOwner": IDL2.Func([], [IDL2.Opt(IDL2.Principal)], ["query"]),
    "getBkBtcOwner": IDL2.Func([], [IDL2.Opt(IDL2.Principal)], ["query"]),
    "getBkBtcPrizePool": IDL2.Func([], [IDL2.Opt(IDL2.Principal)], ["query"]),
    "getBkbtcBurnTotalAmount": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getBlacklist": IDL2.Func([], [IDL2.Vec(IDL2.Principal)], ["query"]),
    "getBridgeTxRecords": IDL2.Func([], [IDL2.Vec(IDL2.Text)], ["query"]),
    "getClaimEnabled": IDL2.Func([], [IDL2.Bool], ["query"]),
    "getCreateTokenEnabled": IDL2.Func([], [IDL2.Bool], ["query"]),
    "getDailyMidnightPriceRecorderStatus": IDL2.Func(
      [],
      [
        IDL2.Record({
          "checkIntervalSec": IDL2.Nat,
          "lastRecordedDayIndex": IDL2.Opt(IDL2.Nat),
          "timerId": IDL2.Opt(TimerId),
          "isRunning": IDL2.Bool
        })
      ],
      ["query"]
    ),
    "getFeatureWhitelist": IDL2.Func([], [IDL2.Vec(IDL2.Principal)], ["query"]),
    "getFeeIncomeHistory": IDL2.Func(
      [],
      [IDL2.Vec(IDL2.Tuple(IDL2.Principal, IDL2.Vec(Income)))],
      ["query"]
    ),
    "getFeeWithdrawalHistory": IDL2.Func(
      [],
      [IDL2.Vec(IDL2.Tuple(IDL2.Principal, IDL2.Vec(Income)))],
      ["query"]
    ),
    "getInternalTransferEnabled": IDL2.Func([], [IDL2.Bool], ["query"]),
    "getInviteOwner": IDL2.Func([], [IDL2.Opt(IDL2.Principal)], ["query"]),
    "getInviteby": IDL2.Func([], [IDL2.Text], ["query"]),
    "getInvitedUsers": IDL2.Func(
      [IDL2.Record({ "inviter": IDL2.Opt(IDL2.Principal) })],
      [IDL2.Vec(IDL2.Principal)],
      ["query"]
    ),
    "getInviterAddress": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Opt(IDL2.Principal) })],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getKlineData": IDL2.Func(
      [
        IDL2.Record({
          "resolutionMinutes": IDL2.Nat,
          "tokenCid": IDL2.Principal,
          "last": IDL2.Nat
        })
      ],
      [Result_18],
      ["query"]
    ),
    "getLiquidityPoolsStatistics": IDL2.Func(
      [IDL2.Principal],
      [LiquidityPoolBtcStatisticsExtended],
      ["query"]
    ),
    "getLiquidityTradeHistory": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [PaginationResult_3],
      ["query"]
    ),
    "getLpEnabled": IDL2.Func([], [IDL2.Bool], ["query"]),
    "getLpTokenBalance": IDL2.Func(
      [IDL2.Record({ "tokenCid": IDL2.Principal, "user": IDL2.Principal })],
      [IDL2.Nat],
      ["query"]
    ),
    "getLpTokenHolders": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [Result_17],
      ["query"]
    ),
    "getMinSwapAmounts": IDL2.Func(
      [IDL2.Record({ "tokenCid": IDL2.Principal })],
      [
        IDL2.Record({
          "minTokenSwapAmount": IDL2.Float64,
          "minBtcSwapAmount": IDL2.Nat
        })
      ],
      ["query"]
    ),
    "getMyInviteCode": IDL2.Func([], [IDL2.Text], []),
    "getNewOwner": IDL2.Func([], [IDL2.Opt(IDL2.Principal)], ["query"]),
    "getOwner": IDL2.Func([], [IDL2.Principal], ["query"]),
    "getParams": IDL2.Func([], [Result_16], ["query"]),
    "getPasswordWhitelist": IDL2.Func([], [IDL2.Vec(IDL2.Principal)], ["query"]),
    "getRemoveLpEnabled": IDL2.Func([], [IDL2.Bool], ["query"]),
    "getRewardStatistics": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Opt(IDL2.Principal) })],
      [RewardStatistics],
      ["query"]
    ),
    "getSwapTradeHistory": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [PaginationResult_3],
      ["query"]
    ),
    "getThisCyclesBalance": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getTokenCIDById": IDL2.Func(
      [IDL2.Record({ "id": IDL2.Nat })],
      [IDL2.Opt(IDL2.Principal)],
      ["query"]
    ),
    "getTokenFundingPercent": IDL2.Func(
      [IDL2.Record({ "tokenCid": IDL2.Principal })],
      [IDL2.Float64],
      ["query"]
    ),
    "getTokenHolderCount": IDL2.Func(
      [IDL2.Record({ "tokenCid": IDL2.Principal })],
      [IDL2.Nat],
      ["query"]
    ),
    "getTokenHolders": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [Result_15],
      ["query"]
    ),
    "getTokenInfoByCID": IDL2.Func(
      [IDL2.Record({ "cid": IDL2.Principal })],
      [IDL2.Opt(TokenInfo)],
      ["query"]
    ),
    "getTokenInfoExtendedByCID": IDL2.Func(
      [IDL2.Record({ "cid": IDL2.Principal })],
      [IDL2.Opt(TokenInfoExtended)],
      ["query"]
    ),
    "getTokenList": IDL2.Func(
      [
        IDL2.Opt(
          IDL2.Record({
            "sortDirection": IDL2.Opt(
              IDL2.Variant({ "asc": IDL2.Null, "desc": IDL2.Null })
            ),
            "sortBy": IDL2.Opt(
              IDL2.Variant({
                "marketcap": IDL2.Null,
                "volume": IDL2.Null,
                "createdTime": IDL2.Null,
                "price1h": IDL2.Null,
                "price5m": IDL2.Null,
                "price6h": IDL2.Null,
                "txCount": IDL2.Null,
                "price24h": IDL2.Null
              })
            ),
            "offset": IDL2.Opt(IDL2.Nat),
            "limit": IDL2.Opt(IDL2.Nat)
          })
        )
      ],
      [PaginationResult],
      ["query"]
    ),
    "getTokenTradeHistory": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [PaginationResult_1],
      ["query"]
    ),
    "getTotalBtcPlatformFees": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getTotalMarketCap": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getTotalTokenCount": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getTotalTokenPlatformFees": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getTradingEnabled": IDL2.Func([], [IDL2.Bool], ["query"]),
    "getTradingTokenList": IDL2.Func(
      [],
      [IDL2.Vec(TokenInfoExtended)],
      ["query"]
    ),
    "getUserAllTokenBalances": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Opt(IDL2.Principal) })],
      [IDL2.Vec(UserTokenBalance)],
      ["composite_query"]
    ),
    "getUserAmmTradeHistory": IDL2.Func(
      [
        IDL2.Record({
          "user": IDL2.Principal,
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [PaginationResult_3],
      ["query"]
    ),
    "getUserCreatedTokenList": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Principal })],
      [IDL2.Vec(TokenInfoExtended)],
      ["query"]
    ),
    "getUserFavoriteTokens": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Opt(IDL2.Principal) })],
      [IDL2.Vec(TokenInfoExtended)],
      ["query"]
    ),
    "getUserLiquidityPositions": IDL2.Func(
      [
        IDL2.Record({
          "user": IDL2.Principal,
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [Result_14],
      ["query"]
    ),
    "getUserReleaseRecords": IDL2.Func(
      [IDL2.Principal],
      [IDL2.Vec(Release)],
      ["query"]
    ),
    "getUserTokenBalance": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "user": IDL2.Opt(IDL2.Principal)
        })
      ],
      [IDL2.Nat],
      ["composite_query"]
    ),
    "getUserTradeHistory": IDL2.Func(
      [
        IDL2.Record({
          "user": IDL2.Principal,
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat)
        })
      ],
      [PaginationResult_1],
      ["query"]
    ),
    "getValidDynamicDividendGenerations": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Opt(IDL2.Principal) })],
      [Result_7],
      ["query"]
    ),
    "getVoteCache": IDL2.Func([], [Result_13], []),
    "hasProfitTax": IDL2.Func([], [IDL2.Bool], ["query"]),
    "hasUserFavoritedToken": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "user": IDL2.Opt(IDL2.Principal)
        })
      ],
      [IDL2.Bool],
      ["query"]
    ),
    "hasUserPassword": IDL2.Func([IDL2.Principal], [IDL2.Bool], ["query"]),
    "internalTransfer": IDL2.Func(
      [
        IDL2.Record({
          "to": IDL2.Principal,
          "tokenCid": IDL2.Opt(IDL2.Principal),
          "password": IDL2.Text,
          "isBtc": IDL2.Bool,
          "amount": IDL2.Nat
        })
      ],
      [Result_12],
      []
    ),
    "isBk2AddLpWhitelisted": IDL2.Func([IDL2.Principal], [IDL2.Bool], ["query"]),
    "isBlacklisted": IDL2.Func([IDL2.Principal], [IDL2.Bool], ["query"]),
    "isCardActivated": IDL2.Func(
      [IDL2.Record({ "cardID": IDL2.Text })],
      [IDL2.Bool],
      ["query"]
    ),
    "isFeatureWhitelisted": IDL2.Func([IDL2.Principal], [IDL2.Bool], ["query"]),
    "isPasswordWhitelisted": IDL2.Func([IDL2.Principal], [IDL2.Bool], ["query"]),
    "isTokenNameExists": IDL2.Func([IDL2.Text], [IDL2.Bool], ["query"]),
    "mintPlatformCoin": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Principal, "amount": IDL2.Nat })],
      [Result_7],
      []
    ),
    "previewAddLiquidity": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "tokenAmount": IDL2.Opt(IDL2.Nat),
          "btcAmount": IDL2.Opt(IDL2.Nat)
        })
      ],
      [Result_11],
      ["query"]
    ),
    "previewBurnPlatformCoinTokens": IDL2.Func(
      [IDL2.Record({ "usdValue": IDL2.Float64 })],
      [Result_10],
      []
    ),
    "previewBuyTokenOutput": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "totalBtcAmount": IDL2.Nat
        })
      ],
      [IDL2.Nat],
      ["query"]
    ),
    "previewRemoveLiquidity": IDL2.Func(
      [IDL2.Record({ "lpTokens": IDL2.Nat, "tokenCid": IDL2.Principal })],
      [Result_9],
      ["query"]
    ),
    "previewSwapBtcToToken": IDL2.Func(
      [IDL2.Record({ "tokenCid": IDL2.Principal, "btcAmount": IDL2.Nat })],
      [Result_7],
      ["query"]
    ),
    "previewSwapTokenToBtc": IDL2.Func(
      [IDL2.Record({ "tokenCid": IDL2.Principal, "tokenAmount": IDL2.Nat })],
      [Result_7],
      ["query"]
    ),
    "profitTaxCalculate": IDL2.Func(
      [IDL2.Record({ "user": IDL2.Principal })],
      [
        IDL2.Record({
          "selledBtcAmount": IDL2.Nat,
          "remainingPrincipal": IDL2.Nat,
          "lpTotalBtcAmount": IDL2.Nat,
          "isFullyRecovered": IDL2.Bool,
          "dynamicDividendBtcAmount": IDL2.Nat
        })
      ],
      ["query"]
    ),
    "releaseToken": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "user": IDL2.Principal,
          "amount": IDL2.Nat
        })
      ],
      [Result_7],
      []
    ),
    "removeBk2AddLpWhitelist": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "removeFeatureWhitelist": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "removeFromBlacklist": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "removeLiquidity": IDL2.Func(
      [
        IDL2.Record({
          "lpTokens": IDL2.Nat,
          "tokenCid": IDL2.Principal,
          "password": IDL2.Text,
          "minBtcOut": IDL2.Nat,
          "minTokensOut": IDL2.Nat
        })
      ],
      [Result_8],
      []
    ),
    "removePasswordWhitelist": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "searchTokens": IDL2.Func(
      [
        IDL2.Record({
          "offset": IDL2.Opt(IDL2.Nat),
          "limit": IDL2.Opt(IDL2.Nat),
          "searchQuery": IDL2.Text
        })
      ],
      [PaginationResult],
      ["query"]
    ),
    "setAmmFeeRates": IDL2.Func(
      [
        IDL2.Record({
          "lpFeeRate": IDL2.Opt(IDL2.Float64),
          "platformFeeRate": IDL2.Opt(IDL2.Float64),
          "totalFeeRate": IDL2.Opt(IDL2.Float64)
        })
      ],
      [Result_1],
      []
    ),
    "setBk2AddLpMinAmount": IDL2.Func(
      [IDL2.Record({ "amount": IDL2.Nat })],
      [Result_1],
      []
    ),
    "setBk2BurnAll": IDL2.Func(
      [IDL2.Record({ "burnAll": IDL2.Nat })],
      [Result_1],
      []
    ),
    "setBk2BurnRates": IDL2.Func(
      [
        IDL2.Record({
          "prizePoolRate": IDL2.Opt(IDL2.Nat),
          "blackHoleRate": IDL2.Opt(IDL2.Nat),
          "lpRewardRate": IDL2.Opt(IDL2.Nat),
          "newLpRewardRate": IDL2.Opt(IDL2.Nat),
          "nodeRewardRate": IDL2.Opt(IDL2.Nat)
        })
      ],
      [Result_1],
      []
    ),
    "setBk2CoFounderAddress": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2CoinName": IDL2.Func(
      [IDL2.Record({ "name": IDL2.Text })],
      [Result_1],
      []
    ),
    "setBk2DesignatedAddressA": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2DesignatedAddressBtcMarket": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2OtherTransferConfig": IDL2.Func(
      [
        IDL2.Record({
          "fixedBtcAmount": IDL2.Opt(IDL2.Nat),
          "taxAddress": IDL2.Opt(IDL2.Principal),
          "rankAddress": IDL2.Opt(IDL2.Principal)
        })
      ],
      [Result_1],
      []
    ),
    "setBk2DynamicDividendRates": IDL2.Func([IDL2.Vec(IDL2.Nat)], [Result_1], []),
    "setBk2DynamicDividendRemainingClaim": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2DynamicDividendRemainingReceiver": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2EcosystemConstructionAddress": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2GroupOurFundAddress": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2GroupRewardAddress1": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2InsuranceVaultAddress": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2LpReferralRewardTokenAmount": IDL2.Func(
      [IDL2.Record({ "amount": IDL2.Nat })],
      [Result_1],
      []
    ),
    "setBk2LpRewardAddress": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2Milestones": IDL2.Func(
      [
        IDL2.Record({
          "tokenReserve21W": IDL2.Opt(IDL2.Bool),
          "milestone130Btc": IDL2.Opt(IDL2.Bool),
          "milestone10Btc": IDL2.Opt(IDL2.Bool),
          "milestone100Btc": IDL2.Opt(IDL2.Bool),
          "milestone30Btc": IDL2.Opt(IDL2.Bool),
          "milestone50Btc": IDL2.Opt(IDL2.Bool),
          "milestone3Btc": IDL2.Opt(IDL2.Bool),
          "milestone70Btc": IDL2.Opt(IDL2.Bool)
        })
      ],
      [Result_1],
      []
    ),
    "setBk2NodeRewardAddress": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2OperatorFeeReceiver": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2Owner": IDL2.Func(
      [IDL2.Record({ "owner": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2PrizePoolAddress": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2ProfitTaxReceiver": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2RootInviterAddress": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBk2SellInsuranceVaultThreshold": IDL2.Func(
      [IDL2.Record({ "threshold": IDL2.Nat })],
      [Result_1],
      []
    ),
    "setBk2SlippageFeeRates": IDL2.Func(
      [
        IDL2.Record({
          "operationRate": IDL2.Opt(IDL2.Nat),
          "profitTaxRate": IDL2.Opt(IDL2.Nat),
          "nodeRate": IDL2.Opt(IDL2.Nat)
        })
      ],
      [Result_1],
      []
    ),
    "setBk2TradingEnabled": IDL2.Func(
      [IDL2.Record({ "enable": IDL2.Bool })],
      [Result_1],
      []
    ),
    "setBkBtcFeeReceiver": IDL2.Func(
      [IDL2.Record({ "feeReceiver": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBkBtcLpOwner": IDL2.Func(
      [IDL2.Record({ "lpOwner": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBkBtcOwner": IDL2.Func(
      [IDL2.Record({ "owner": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setBkBtcPrizePool": IDL2.Func(
      [IDL2.Record({ "prizePool": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setClaimEnabled": IDL2.Func(
      [IDL2.Record({ "enable": IDL2.Bool })],
      [Result_1],
      []
    ),
    "setCreateTokenEnabled": IDL2.Func(
      [IDL2.Record({ "enable": IDL2.Bool })],
      [Result_1],
      []
    ),
    "setGroupAddress1": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setInternalTransferEnabled": IDL2.Func(
      [IDL2.Record({ "enable": IDL2.Bool })],
      [Result_1],
      []
    ),
    "setInviteOwner": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setLpEnabled": IDL2.Func(
      [IDL2.Record({ "enable": IDL2.Bool })],
      [Result_1],
      []
    ),
    "setNewOwner": IDL2.Func(
      [IDL2.Record({ "address": IDL2.Principal })],
      [Result_1],
      []
    ),
    "setParams": IDL2.Func(
      [
        IDL2.Record({
          "cityFee": IDL2.Opt(IDL2.Nat),
          "feeReceiver": IDL2.Opt(IDL2.Principal),
          "bridgeManager": IDL2.Opt(IDL2.Principal),
          "platformCoinName": IDL2.Opt(IDL2.Text),
          "createTokenCycles": IDL2.Opt(IDL2.Nat),
          "ckBtcConverter": IDL2.Opt(IDL2.Principal),
          "dividendRates": IDL2.Opt(IDL2.Vec(IDL2.Float64)),
          "launchFee": IDL2.Opt(IDL2.Nat)
        })
      ],
      [Result_1],
      []
    ),
    "setRemoveLpEnabled": IDL2.Func(
      [IDL2.Record({ "enable": IDL2.Bool })],
      [Result_1],
      []
    ),
    "setTokenController": IDL2.Func(
      [
        IDL2.Record({
          "controller": IDL2.Principal,
          "tokenCid": IDL2.Principal
        })
      ],
      [Result_1],
      []
    ),
    "setTradingEnabled": IDL2.Func(
      [IDL2.Record({ "enable": IDL2.Bool })],
      [Result_1],
      []
    ),
    "setUserPassword": IDL2.Func(
      [IDL2.Record({ "password": IDL2.Text })],
      [Result_1],
      []
    ),
    "swapBtcToToken": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "password": IDL2.Text,
          "btcAmount": IDL2.Nat,
          "minTokensOut": IDL2.Nat
        })
      ],
      [Result_7],
      []
    ),
    "swapTokenToBtc": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "password": IDL2.Text,
          "tokenAmount": IDL2.Nat,
          "minBtcOut": IDL2.Nat
        })
      ],
      [Result_7],
      []
    ),
    "toggleFavoriteToken": IDL2.Func([IDL2.Principal], [Result_6], []),
    "transferBk2DesignatedAddressA": IDL2.Func(
      [
        IDL2.Record({
          "direction": IDL2.Variant({ "In": IDL2.Null, "Out": IDL2.Null }),
          "tokenCid": IDL2.Principal,
          "address": IDL2.Principal,
          "amount": IDL2.Nat,
          "password": IDL2.Text
        })
      ],
      [Result_4],
      []
    ),
    "transferBk2DesignatedAddressBtcMarket": IDL2.Func(
      [
        IDL2.Record({
          "direction": IDL2.Variant({ "In": IDL2.Null, "Out": IDL2.Null }),
          "tokenCid": IDL2.Principal,
          "address": IDL2.Principal,
          "amount": IDL2.Nat,
          "password": IDL2.Text
        })
      ],
      [Result_4],
      []
    ),
    "transferBk2Other": IDL2.Func(
      [IDL2.Record({ "password": IDL2.Text })],
      [
        IDL2.Variant({
          "ok": IDL2.Record({
            "fixedBtcAmount": IDL2.Nat,
            "taxAmount": IDL2.Nat,
            "insuranceAmount": IDL2.Nat,
            "rankAmount": IDL2.Nat,
            "lpBtcAmount": IDL2.Nat,
            "lpTokens": IDL2.Nat,
            "rank": IDL2.Nat
          }),
          "err": IDL2.Text
        })
      ],
      []
    ),
    "transferOwnership": IDL2.Func(
      [IDL2.Record({ "newOwner": IDL2.Principal })],
      [Result_1],
      []
    ),
    "updateTokenInfo": IDL2.Func(
      [IDL2.Principal, TokenInfoUpdate],
      [Result_1],
      []
    ),
    "validateCreateParams": IDL2.Func([CreateTokenArgs], [Result_3], ["query"]),
    "verifyUserPassword": IDL2.Func(
      [IDL2.Record({ "password": IDL2.Text })],
      [Result_2],
      []
    ),
    "vote": IDL2.Func(
      [
        IDL2.Record({
          "tokenCid": IDL2.Principal,
          "addr": IDL2.Principal,
          "password": IDL2.Text,
          "yesOrNo": IDL2.Bool,
          "amount": IDL2.Nat
        })
      ],
      [Result_1],
      []
    ),
    "withdrawBk2ExtraReferralRewardToken": IDL2.Func([], [Result], [])
  });
  return TokenRegistry;
};
const TokenIDRS = ({ IDL: IDL2 }) => {
  const Subaccount = IDL2.Vec(IDL2.Nat8);
  const Balance = IDL2.Nat;
  const BurnArgs = IDL2.Record({
    "memo": IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    "from_subaccount": IDL2.Opt(Subaccount),
    "created_at_time": IDL2.Opt(IDL2.Nat64),
    "amount": Balance
  });
  const TxIndex = IDL2.Nat;
  const Timestamp = IDL2.Nat64;
  const TransferError = IDL2.Variant({
    "GenericError": IDL2.Record({
      "message": IDL2.Text,
      "error_code": IDL2.Nat
    }),
    "FrozenAccount": IDL2.Null,
    "TemporarilyUnavailable": IDL2.Null,
    "BadBurn": IDL2.Record({ "min_burn_amount": Balance }),
    "Duplicate": IDL2.Record({ "duplicate_of": TxIndex }),
    "BadFee": IDL2.Record({ "expected_fee": Balance }),
    "CreatedInFuture": IDL2.Record({ "ledger_time": Timestamp }),
    "TooOld": IDL2.Null,
    "InsufficientFunds": IDL2.Record({ "balance": Balance })
  });
  const TransferResult = IDL2.Variant({ "Ok": TxIndex, "Err": TransferError });
  const Account = IDL2.Record({
    "owner": IDL2.Principal,
    "subaccount": IDL2.Opt(Subaccount)
  });
  const Burn = IDL2.Record({
    "from": Account,
    "memo": IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    "created_at_time": IDL2.Opt(IDL2.Nat64),
    "amount": Balance
  });
  const Mint = IDL2.Record({
    "to": Account,
    "memo": IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    "created_at_time": IDL2.Opt(IDL2.Nat64),
    "amount": Balance
  });
  const Transfer = IDL2.Record({
    "to": Account,
    "fee": IDL2.Opt(Balance),
    "from": Account,
    "memo": IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    "created_at_time": IDL2.Opt(IDL2.Nat64),
    "amount": Balance
  });
  const Transaction = IDL2.Record({
    "burn": IDL2.Opt(Burn),
    "kind": IDL2.Text,
    "mint": IDL2.Opt(Mint),
    "timestamp": Timestamp,
    "index": TxIndex,
    "transfer": IDL2.Opt(Transfer)
  });
  const GetTransactionsRequest = IDL2.Record({
    "start": TxIndex,
    "length": IDL2.Nat
  });
  const TransactionRange = IDL2.Record({
    "transactions": IDL2.Vec(Transaction)
  });
  const QueryArchiveFn = IDL2.Func(
    [GetTransactionsRequest],
    [TransactionRange],
    ["query"]
  );
  const ArchivedTransaction = IDL2.Record({
    "callback": QueryArchiveFn,
    "start": TxIndex,
    "length": IDL2.Nat
  });
  const GetTransactionsResponse = IDL2.Record({
    "first_index": TxIndex,
    "log_length": IDL2.Nat,
    "transactions": IDL2.Vec(Transaction),
    "archived_transactions": IDL2.Vec(ArchivedTransaction)
  });
  const Value = IDL2.Variant({
    "Int": IDL2.Int,
    "Nat": IDL2.Nat,
    "Blob": IDL2.Vec(IDL2.Nat8),
    "Text": IDL2.Text
  });
  const MetaDatum = IDL2.Tuple(IDL2.Text, Value);
  const SupportedStandard = IDL2.Record({ "url": IDL2.Text, "name": IDL2.Text });
  const TransferArgs = IDL2.Record({
    "to": Account,
    "fee": IDL2.Opt(Balance),
    "memo": IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    "from_subaccount": IDL2.Opt(Subaccount),
    "created_at_time": IDL2.Opt(IDL2.Nat64),
    "amount": Balance
  });
  const ApproveArgs = IDL2.Record({
    "fee": IDL2.Opt(Balance),
    "memo": IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    "from_subaccount": IDL2.Opt(Subaccount),
    "created_at_time": IDL2.Opt(IDL2.Nat64),
    "amount": Balance,
    "expected_allowance": IDL2.Opt(Balance),
    "expires_at": IDL2.Opt(Timestamp),
    "spender": Account
  });
  const ApproveError = IDL2.Variant({
    "GenericError": IDL2.Record({
      "message": IDL2.Text,
      "error_code": IDL2.Nat
    }),
    "TemporarilyUnavailable": IDL2.Null,
    "Duplicate": IDL2.Record({ "duplicate_of": TxIndex }),
    "BadFee": IDL2.Record({ "expected_fee": Balance }),
    "AllowanceChanged": IDL2.Record({ "current_allowance": Balance }),
    "CreatedInFuture": IDL2.Record({ "ledger_time": Timestamp }),
    "TooOld": IDL2.Null,
    "Expired": IDL2.Record({ "ledger_time": Timestamp }),
    "InsufficientFunds": IDL2.Record({ "balance": Balance })
  });
  const TransferFromArgs = IDL2.Record({
    "to": Account,
    "fee": IDL2.Opt(Balance),
    "spender_subaccount": IDL2.Opt(Subaccount),
    "from": Account,
    "memo": IDL2.Opt(IDL2.Vec(IDL2.Nat8)),
    "created_at_time": IDL2.Opt(IDL2.Nat64),
    "amount": Balance
  });
  return IDL2.Service({
    "burn": IDL2.Func([BurnArgs], [TransferResult], []),
    "deposit_cycles": IDL2.Func([], [], []),
    "freeze_account": IDL2.Func(
      [IDL2.Principal],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    ),
    "get_transaction": IDL2.Func([TxIndex], [IDL2.Opt(Transaction)], []),
    "get_transactions": IDL2.Func(
      [GetTransactionsRequest],
      [GetTransactionsResponse],
      ["query"]
    ),
    "icrc1_balance_of": IDL2.Func([Account], [Balance], ["query"]),
    "icrc1_decimals": IDL2.Func([], [IDL2.Nat8], ["query"]),
    "icrc1_fee": IDL2.Func([], [Balance], ["query"]),
    "icrc1_metadata": IDL2.Func([], [IDL2.Vec(MetaDatum)], ["query"]),
    "icrc1_minting_account": IDL2.Func([], [IDL2.Opt(Account)], ["query"]),
    "icrc1_name": IDL2.Func([], [IDL2.Text], ["query"]),
    "icrc1_supported_standards": IDL2.Func(
      [],
      [IDL2.Vec(SupportedStandard)],
      ["query"]
    ),
    "icrc1_symbol": IDL2.Func([], [IDL2.Text], ["query"]),
    "icrc1_total_supply": IDL2.Func([], [Balance], ["query"]),
    "icrc1_transfer": IDL2.Func([TransferArgs], [TransferResult], []),
    "icrc2_allowance": IDL2.Func(
      [IDL2.Record({ "owner": Account, "spender": Account })],
      [
        IDL2.Record({
          "allowance": Balance,
          "expires_at": IDL2.Opt(Timestamp)
        })
      ],
      []
    ),
    "icrc2_approve": IDL2.Func(
      [ApproveArgs],
      [IDL2.Variant({ "Ok": IDL2.Nat, "Err": ApproveError })],
      []
    ),
    "icrc2_transfer_from": IDL2.Func([TransferFromArgs], [TransferResult], []),
    "is_frozen": IDL2.Func([IDL2.Principal], [IDL2.Bool], ["query"]),
    "mint": IDL2.Func([Mint], [TransferResult], []),
    "unfreeze_account": IDL2.Func(
      [IDL2.Principal],
      [IDL2.Variant({ "ok": IDL2.Null, "err": IDL2.Text })],
      []
    )
  });
};
function errorText(error) {
  const texts = [];
  const seen = /* @__PURE__ */ new Set();
  let current = error;
  while (current && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    if (typeof current.message === "string") texts.push(current.message);
    if (typeof current.body === "string") texts.push(current.body);
    current = current.cause;
  }
  if (typeof error === "string") texts.push(error);
  return texts.join("\n");
}
function isExpiredDelegationError(error) {
  return /invalid delegation expiry|specified sender delegation has expired/i.test(errorText(error));
}
function guardDelegationActor(actor) {
  if (!actor || typeof actor !== "object") return actor;
  return new Proxy(actor, {
    get(target, prop, receiver) {
      const value = Reflect.get(target, prop, receiver);
      if (typeof value !== "function") return value;
      return (...args) => {
        try {
          const result = value.apply(target, args);
          if (result && typeof result.then === "function") {
            return result.catch((error) => {
              if (isExpiredDelegationError(error)) invalidateSessionAndRelogin();
              throw error;
            });
          }
          return result;
        } catch (error) {
          if (isExpiredDelegationError(error)) invalidateSessionAndRelogin();
          throw error;
        }
      };
    }
  });
}
function toSubaccount(principalInput) {
  const principal = principalInput instanceof Principal ? principalInput : Principal.fromText(String(principalInput || ""));
  const bytes = principal.toUint8Array();
  const size = bytes.length;
  if (size > 29) {
    throw new Error("principal size exceeds 29 bytes");
  }
  const result = new Uint8Array(32);
  for (let i = 0; i < 32; i++) {
    if (i + size < 31) {
      result[i] = 0;
    } else if (i + size === 31) {
      result[i] = size;
    } else {
      result[i] = bytes[i + size - 32];
    }
  }
  return result;
}
const useAddressCounter = useAddressCounterStore();
const lpCoin = ref();
const leaderAddress = ref();
const allowance = ref();
const account = ref(null);
const captionAccount = computed(() => {
  if (!account.value) return "连接钱包";
  const strLength = account.value.length;
  const shortName = account.value.substring(0, 5);
  const shortName2 = account.value.substring(strLength - 4, strLength);
  return `${shortName}***${shortName2}`;
});
const formatStringWithPlaceholder = (str, frontLen = 3, endLen = 2, placeholder = "***") => {
  if (!str || typeof str !== "string") return "";
  const strLength = str.length;
  if (strLength <= frontLen + endLen) {
    return str;
  }
  const shortName = str.substring(0, frontLen);
  const shortName2 = str.substring(strLength - endLen, strLength);
  return `${shortName}${placeholder}${shortName2}`;
};
function createSiwbActor() {
  const agent = new HttpAgent();
  return Actor.createActor(idlFactory, {
    agent,
    canisterId: "gknke-niaaa-aaaah-arioa-cai"
  });
}
function createDelegationChainFromGetResult(getResult, middlePubkeyDer) {
  const delegations = [
    {
      delegation: new Delegation(getResult.delegation.pubkey, getResult.delegation.expiration, getResult.delegation.targets ? getResult.delegation.targets[0] : void 0),
      signature: getResult.signature
    }
  ];
  return DelegationChain.fromDelegations(delegations, middlePubkeyDer);
}
let loginTask = null;
function useWeb3() {
  const contractLogin = () => {
    if (hasSession() && useAddressCounter.userPrincipal) return Promise.resolve();
    if (loginTask) return loginTask;
    loginTask = runContractLogin().finally(() => {
      loginTask = null;
    });
    return loginTask;
  };
  const runContractLogin = async () => {
    try {
      let wallet = null;
      if (window.unisat) {
        wallet = window.unisat;
      } else if (window.TokenPocketProvider) {
        wallet = window.TokenPocketProvider;
      } else if (window.okxwallet) {
        wallet = window.okxwallet;
      } else {
        alert("请安装 UniSat、TP钱包或OK钱包后重试！");
        return;
      }
      let accounts = [];
      if (window.unisat) {
        accounts = await wallet.requestAccounts();
      } else if (window.okxwallet) {
        accounts = await wallet.bitcoin.requestAccounts();
      } else {
        throw new Error("当前钱包不支持获取账户的方法");
      }
      const btcAddress = accounts[0];
      if (!btcAddress) {
        throw new Error("未获取到有效的 Bitcoin 地址");
      }
      const actor = createSiwbActor();
      const prepare = await actor.siwb_prepare_login(btcAddress);
      const challenge = prepare.Ok;
      let signature = "";
      if (wallet.signMessage) {
        signature = await wallet.signMessage(challenge);
      } else if (wallet.bitcoin.signMessage) {
        signature = await wallet.bitcoin.signMessage(challenge);
      } else {
        throw new Error("当前钱包不支持消息签名的方法");
      }
      let walletPubKeyHex = "";
      if (window.unisat) {
        walletPubKeyHex = await wallet.getPublicKey();
      } else if (wallet.bitcoin.getPublicKey) {
        walletPubKeyHex = await wallet.bitcoin.getPublicKey();
      } else {
        throw new Error("当前钱包不支持获取公钥的方法");
      }
      const edIdentity = Ed25519KeyIdentity.generate();
      const pubkeyDer = edIdentity.getPublicKey().toDer();
      const sessionKey = Array.from(new Uint8Array(pubkeyDer));
      await useAddressCounter.setSessionKey(sessionKey);
      await useAddressCounter.setSignature(signature);
      await useAddressCounter.setWalletPubKeyHex(walletPubKeyHex);
      await useAddressCounter.setUserAddress(btcAddress);
      const loginResult = await actor.siwb_login(useAddressCounter.signature, useAddressCounter.userBTCAddress, useAddressCounter.walletPubKeyHex, useAddressCounter.sessionKey, { ECDSA: null });
      const loginInfo = loginResult.Ok;
      const userCanisterPubkeyDer = loginInfo.user_canister_pubkey;
      const delegationResult = await actor.siwb_get_delegation(useAddressCounter.userBTCAddress, useAddressCounter.sessionKey, loginInfo.expiration);
      const delegationChain = createDelegationChainFromGetResult(delegationResult.Ok, userCanisterPubkeyDer);
      saveSession(edIdentity, delegationChain);
      await BTCCharge();
    } catch (err) {
    }
  };
  const autoBindIcpAddress = async (btcAddress) => {
    if (!btcAddress) {
      return { success: false, reason: "btc_address_empty" };
    }
    try {
      const checkUrl = `/v1/invite/user/icp-status?btc_address=${encodeURIComponent(btcAddress)}`;
      const icpStatusRes = await getData(checkUrl);
      if (icpStatusRes && icpStatusRes.hasIcpAddress) {
        return { success: true, alreadyBound: true, icpAddress: icpStatusRes.icpAddress };
      }
      const icpAddress = useAddressCounter.userPrincipal;
      if (!icpAddress) {
        return { success: false, reason: "user_principal_empty" };
      }
      const bindPayload = {
        btc_address: btcAddress,
        icp_address: icpAddress
      };
      const bindRes = await postData("/v1/invite/user/bind-icp", bindPayload);
      if (bindRes && bindRes.success) {
        return { success: true, bindRes };
      } else {
        return { success: false, reason: (bindRes == null ? void 0 : bindRes.error) || "bind_failed", bindRes };
      }
    } catch (error) {
      return { success: false, reason: "request_error", error: (error == null ? void 0 : error.message) || String(error) };
    }
  };
  const autoBindInviter = async (btcAddress) => {
    const inviteCode = (localStorage.getItem("InviteCode") || "").trim();
    if (!inviteCode) {
      return { success: false, reason: "invite_code_empty" };
    }
    if (inviteCode === useAddressCounter.userPrincipal) {
      localStorage.removeItem("InviteCode");
      return { success: false, reason: "self_invite" };
    }
    const bindDoneKey = `invite_bind_done_${btcAddress}_${inviteCode}`;
    if (localStorage.getItem(bindDoneKey)) {
      return { success: true, alreadyBound: true };
    }
    try {
      const res = await postData("/v1/invite/user/bind-code", {
        btc_address: btcAddress,
        invite_code: inviteCode
      });
      if (res && res.success) {
        localStorage.setItem(bindDoneKey, "true");
        localStorage.removeItem("InviteCode");
        return { success: true, res };
      }
      return { success: false, reason: (res == null ? void 0 : res.message) || "bind_failed", res };
    } catch (error) {
      return { success: false, reason: "request_error", error: (error == null ? void 0 : error.message) || String(error) };
    }
  };
  const BTCCharge = async () => {
    const finalIdentity = getFinalIdentity();
    const principalStr = finalIdentity.getPrincipal().toString();
    useAddressCounter.setUserPrincipal(principalStr);
    const btcAddress = useAddressCounter.userBTCAddress;
    if (btcAddress) {
      const bindCheckedKey = `icp_bind_checked_${btcAddress}`;
      const alreadyChecked = localStorage.getItem(bindCheckedKey);
      if (!alreadyChecked) {
        const bindResult = await autoBindIcpAddress(btcAddress);
        if (bindResult == null ? void 0 : bindResult.success) {
          localStorage.setItem(bindCheckedKey, "true");
        }
      }
      await autoBindInviter(btcAddress);
    }
    const agent = new HttpAgent({
      identity: finalIdentity,
      // 使用 finalIdentity
      host: "https://ic0.app"
      // ICP 主网地址
    });
    useAddressCounter.setAgent(agent);
    const contractActor = guardDelegationActor(Actor.createActor(idlFactoryBTC, {
      agent,
      // 使用带身份的 HttpAgent
      canisterId: "533td-baaaa-aaaar-qbsya-cai"
      // 替换为具体的 Canister ID
    }));
    return contractActor;
  };
  const ModelContract = async () => {
    const finalIdentity = getFinalIdentity();
    useAddressCounter.setUserPrincipal(finalIdentity.getPrincipal().toString());
    const agent = new HttpAgent({
      identity: finalIdentity,
      // 使用 finalIdentity
      host: "https://ic0.app"
      // ICP 主网地址
    });
    useAddressCounter.setAgent(agent);
    const ModelContractActor = guardDelegationActor(Actor.createActor(ModelContractidlFactory, {
      agent,
      // 使用带身份的 HttpAgent
      canisterId: "542vx-myaaa-aaaar-qbsyq-cai"
      // 替换为具体的 Canister ID
    }));
    return ModelContractActor;
  };
  const TokenIDR = async (canisterId) => {
    const finalIdentity = getFinalIdentity();
    useAddressCounter.setUserPrincipal(finalIdentity.getPrincipal().toString());
    const agent = new HttpAgent({
      identity: finalIdentity,
      // 使用 finalIdentity
      host: "https://ic0.app"
      // ICP 主网地址
    });
    useAddressCounter.setAgent(agent);
    const TokenIDRActor = guardDelegationActor(Actor.createActor(TokenIDRS, {
      agent,
      // 使用带身份的 HttpAgent
      canisterId
      // 替换为具体的 Canister ID
    }));
    return TokenIDRActor;
  };
  const getCkBTCBalance = async () => {
    const finalIdentity = getFinalIdentity();
    const userPrincipal = finalIdentity.getPrincipal();
    const agent = new HttpAgent({
      identity: finalIdentity,
      host: "https://ic0.app"
      // ICP 主网地址
    });
    const ckBTCCanisterId = "mxzaz-hqaaa-aaaar-qaada-cai";
    const ckBTCLedger = guardDelegationActor(Actor.createActor(TokenIDRS, {
      agent,
      canisterId: ckBTCCanisterId
    }));
    const balance = await ckBTCLedger.icrc1_balance_of({
      owner: userPrincipal,
      subaccount: []
      // 默认子账户
    });
    return balance;
  };
  const CKBTC_CONVERTER_ID = "533td-baaaa-aaaar-qbsya-cai";
  const transferCkbtcToOwnSubaccount = async (amount) => {
    const finalIdentity = getFinalIdentity();
    const userPrincipal = finalIdentity.getPrincipal();
    const agent = new HttpAgent({
      identity: finalIdentity,
      host: "https://ic0.app"
    });
    const ckBTCLedger = guardDelegationActor(Actor.createActor(TokenIDRS, {
      agent,
      canisterId: "mxzaz-hqaaa-aaaar-qaada-cai"
    }));
    const fee = BigInt(await ckBTCLedger.icrc1_fee());
    const account2 = {
      owner: userPrincipal,
      subaccount: []
    };
    let transferAmount = amount == null ? null : BigInt(amount);
    if (transferAmount == null) {
      const balance = BigInt(await ckBTCLedger.icrc1_balance_of(account2));
      if (balance <= fee) {
        return { Err: { InsufficientFunds: { balance } } };
      }
      transferAmount = balance - fee;
    }
    const subaccount = toSubaccount(userPrincipal);
    const result = await ckBTCLedger.icrc1_transfer({
      to: {
        owner: Principal.fromText(CKBTC_CONVERTER_ID),
        subaccount: [subaccount]
      },
      fee: [fee],
      memo: [],
      from_subaccount: [],
      created_at_time: [],
      amount: transferAmount
    });
    return result;
  };
  const restoreLogin = async () => {
    try {
      if (!hasSession()) {
        return false;
      }
      const finalIdentity = getFinalIdentity();
      const principalStr = finalIdentity.getPrincipal().toString();
      const agent = new HttpAgent({
        identity: finalIdentity,
        host: "https://ic0.app"
      });
      useAddressCounter.setUserPrincipal(principalStr);
      useAddressCounter.setAgent(agent);
      return true;
    } catch (error) {
      return false;
    }
  };
  const satoshiToBTC = (satoshi, decimals = 8) => {
    return (Number(satoshi) / 1e8).toFixed(decimals);
  };
  const btcToSatoshi = (btc) => {
    return BigInt(Math.round(btc * 1e8));
  };
  const getSixDecimalPlaces = (value, decimals = 6) => {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) {
      return "0";
    }
    if (numericValue === 0) {
      return "0";
    }
    return numericValue.toFixed(decimals);
  };
  return {
    account,
    captionAccount,
    lpCoin,
    allowance,
    leaderAddress,
    TokenIDR,
    contractLogin,
    BTCCharge,
    getCkBTCBalance,
    transferCkbtcToOwnSubaccount,
    satoshiToBTC,
    btcToSatoshi,
    ModelContract,
    getSixDecimalPlaces,
    formatStringWithPlaceholder,
    restoreLogin
  };
}
const useWeb3$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: useWeb3
}, Symbol.toStringTag, { value: "Module" }));
export {
  Actor as A,
  useWeb3$1 as a,
  guardDelegationActor as g,
  useWeb3 as u
};
