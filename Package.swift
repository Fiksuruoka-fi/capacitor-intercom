// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "FoodelloIntercom",
    platforms: [.iOS(.v16)],
    products: [
        .library(
            name: "FoodelloIntercom",
            targets: ["IntercomPlugin"]
        )
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0"),
        .package(url: "https://github.com/intercom/intercom-ios-sp.git", from: "19.13.0"),
    ],
    targets: [
        .target(
            name: "IntercomPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor"),
                .product(name: "Intercom", package: "intercom-ios-sp"),
            ],
            path: "ios/Plugin"
        ),
        .testTarget(
            name: "IntercomPluginTests",
            dependencies: ["IntercomPlugin"],
            path: "ios/PluginTests"
        ),
    ]
)
