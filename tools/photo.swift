// Cuts, scales and saves a photo as .jpg and as a smaller .avif. Compile first: swiftc -O -module-cache-path $TMPDIR/mc -o $TMPDIR/photo tools/photo.swift
//   photo <in> <out without extension> <x> <y> <w> <h> <width of the result>
import Foundation
import ImageIO
import CoreGraphics
let a = CommandLine.arguments
guard a.count == 8, let s = CGImageSourceCreateWithURL(URL(fileURLWithPath: a[1]) as CFURL, nil) else { print("cannot read"); exit(1) }
let opt = [kCGImageSourceCreateThumbnailFromImageAlways: true, kCGImageSourceCreateThumbnailWithTransform: true, kCGImageSourceThumbnailMaxPixelSize: 20000] as CFDictionary
guard let full = CGImageSourceCreateThumbnailAtIndex(s, 0, opt) else { print("cannot open"); exit(1) }
let n = a[3...7].map { Double($0)! }
let box = n[2] > 0 ? CGRect(x: n[0], y: n[1], width: n[2], height: n[3]) : CGRect(x: 0, y: 0, width: full.width, height: full.height)
guard let cut = full.cropping(to: box) else { print("bad cut"); exit(1) }
let W = min(Int(n[4]), cut.width), H = Int((Double(W) * Double(cut.height) / Double(cut.width)).rounded())
let c = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
c.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1)); c.fill(CGRect(x: 0, y: 0, width: W, height: H))
c.interpolationQuality = .high
c.draw(cut, in: CGRect(x: 0, y: 0, width: W, height: H))
let img = c.makeImage()!
func save(_ type: String, _ ext: String, _ q: Double) -> Int {
  let d = NSMutableData()
  guard let o = CGImageDestinationCreateWithData(d, type as CFString, 1, nil) else { return 0 }
  CGImageDestinationAddImage(o, img, [kCGImageDestinationLossyCompressionQuality: q] as CFDictionary)
  guard CGImageDestinationFinalize(o), d.length > 0 else { return 0 }
  try? (d as Data).write(to: URL(fileURLWithPath: a[2] + ext)); return d.length
}
let j = save("public.jpeg", ".jpg", 0.8), v = save("public.avif", ".avif", 0.6)
print("\(W)x\(H) jpg \(j / 1024)K avif \(v / 1024)K")
