/* Test entry: every suite registers into the shared harness, then one verdict. */
import "./upstream.test";
import "./enhanced.test";
import "./modules.test";
import { finish } from "./harness";

finish();
