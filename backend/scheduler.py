# ---------------- ENERGY MODEL ----------------
def calculate_energy(cpu_util, node_type="fog"):

    base_power = {
        "device": 10,
        "edge": 15,
        "fog": 20,
        "cloud": 40
    }

    return base_power[node_type] + (cpu_util * 0.5)


# ---------------- FOG SCHEDULING ----------------
def select_best_fog_node(predicted_tier, latency, cpu_util):

    fog_nodes = {
        "Fog_Node_1": 65,
        "Fog_Node_2": 40,
        "Fog_Node_3": 80
    }

    edge_nodes = {
        "Edge_Node_1": 30,
        "Edge_Node_2": 50
    }

    # CLOUD FALLBACK
    if latency > 150 or cpu_util > 90:
        return "Cloud"

    # DEVICE → EDGE
    if predicted_tier == "Device":
        return min(edge_nodes, key=edge_nodes.get)

    # EDGE → EDGE
    if predicted_tier == "Edge":
        return min(edge_nodes, key=edge_nodes.get)

    # FOG → BEST FOG NODE (LOAD BALANCING)
    if predicted_tier == "Fog":
        return min(fog_nodes, key=fog_nodes.get)

    # DEFAULT
    return min(fog_nodes, key=fog_nodes.get)


# ---------------- QoS ----------------
def qos_check(latency):

    if latency <= 80:
        return "Excellent"
    elif latency <= 120:
        return "Good"
    elif latency <= 150:
        return "Poor"
    else:
        return "Failed"
