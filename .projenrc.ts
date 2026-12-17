import { AlmaCdkConstructLibrary } from "@alma-cdk/construct-library";
import { cdk } from "projen";

const MAJOR_VERSION = 2;

const project = new AlmaCdkConstructLibrary({
  name: "@alma-cdk/origin-verify",
  author: "Alma Media",
  authorAddress: "opensource@almamedia.dev",
  description: "Enforce origin traffic via CloudFront.",
  repositoryUrl: "https://github.com/alma-cdk/origin-verify.git",
  stability: cdk.Stability.EXPERIMENTAL,
  majorVersion: MAJOR_VERSION,
  releaseEnvironment: "production",
  keywords: [
    "cdk",
    "aws-cdk",
    "awscdk",
    "aws",
    "cloudfront",
    "api-gateway",
    "application-load-balancer",
  ],

  devDeps: ["aws-cdk-lib", "constructs", "@alma-cdk/construct-library"],
  bundledDeps: [],

  // glob 7 has no fix for GHSA-c6wh-w8c3-cv3g. test-exclude 6 calls
  // promisify(require("glob")), which fails on glob 9+, so it moves to 7
  // (the version babel-plugin-istanbul 8 uses).
  pnpmSettings: {
    overrides: {
      "test-exclude@<7.0.0": "^7.0.2",
      "glob@<9.0.0": "^14.0.6",
    },
  },
});

project.addPackageIgnore("/examples/");

project.synth();
