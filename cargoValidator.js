
const normalizeUnits = (manifest) => {
  const newManifest = { ...manifest };
  if (newManifest.unit === "lb") {
    return {
      ...newManifest,
      weight: newManifest.weight * 0.45,
      unit: "kg"
    };
  }
  return { ...newManifest };
}


function validateManifest(manifest) {
  const result = {};
  if (!("containerId" in manifest)) {
    result.containerId = "Missing"
  }
  else if
    (typeof manifest.containerId === "string" || !Number.isInteger(manifest.containerId) || manifest.containerId <= 0) {
    result.containerId = "Invalid"
  }

  if (!("destination" in manifest)) {
    result.destination = "Missing"
  }
  else if (typeof manifest.destination !== "string" || manifest.destination.trim() === "") {
    result.destination = "Invalid"
  }

  if (!("weight" in manifest)) {
    result.weight = "Missing"
  }
  else if (typeof manifest.weight !== "number" || manifest.weight <= 0 || Number.isNaN(manifest.weight)) {
    result.weight = "Invalid"
  }

  if (!("unit" in manifest)) {
    result.unit = "Missing"
  }
  else if (manifest.unit !== "lb" && manifest.unit !== "kg") {
    result.unit = "Invalid"
  }

  if (!("hazmat" in manifest)) {
    result.hazmat = "Missing"
  }
  else if (typeof manifest.hazmat !== "boolean") {
    result.hazmat = "Invalid"
  }

  if (!result.containerId && !result.destination && !result.weight && !result.unit && !result.hazmat) {
    return {}
  }
  return result;
}


const processManifest = (manifest) => {
  const validation = validateManifest(manifest)

  if (Object.keys(validation).length === 0) {
    const normalize = normalizeUnits(manifest)

    console.log(`Validation success: ${manifest.containerId}`)
    console.log(`Total weight: ${normalize.weight} kg`)
  }
  else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(validation);
  }
}
