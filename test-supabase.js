const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

const dotenvText = fs.readFileSync(path.join(__dirname, ".env"), "utf8");
const env = {};
dotenvText.split("\n").forEach(line => {
  const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (match) {
    let value = match[2] || "";
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }
    env[match[1]] = value;
  }
});

const supabaseUrl = env.SUPABASE_URL || "";
const supabaseKey = env.SUPABASE_ANON_KEY || "";

console.log("Supabase URL:", supabaseUrl);
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  console.log("Querying profiles table...");
  const { data, error } = await supabase.from("profiles").select("*").limit(2);
  if (error) {
    console.error("Error querying profiles table:", error);
  } else {
    console.log("Success! Query result:", data);
  }
}

test();
