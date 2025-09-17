(:~
This configuration can be found here:
https://documentation.fontoxml.com/latest/tablecellstylingtranslationquery-99980533898c
 ~:)

module namespace app = 'http://www.fontoxml.com/app';

declare %public function app:evaluateBorderStyle(
    $style as xs:string?,
    $width as xs:string?,
    $isEdge as xs:boolean,
    $hasTableBorder as xs:boolean
) as map(*) {
    if ((not($style) or ($style = "none" and $isEdge)) and $hasTableBorder)
        then map {
            "width": "1px",
            "style": "ridge"
        }
        else map {
            "width": $width,
            "style": $style
        }
};

declare %public function app:cellStylingTranslationQuery(
    $cellNode as node(),
    $tableEdges as map(xs:string, xs:boolean)
) as map(*) {
    let $hasTableBorder := number($cellNode/ancestor::table[1]/@border) = 1
    let $styles := app:parseStyleAttribute(string($cellNode/@style))
    return map {
        "borderTop": app:evaluateBorderStyle(
            $styles("border-top-style"),
            $styles("border-top-width"),
            $tableEdges?topEdge,
            $hasTableBorder
        ),
        "borderBottom": app:evaluateBorderStyle(
            $styles("border-bottom-style"),
            $styles("border-bottom-width"),
            $tableEdges?bottomEdge,
            $hasTableBorder
        ),
        "borderLeft": app:evaluateBorderStyle(
            $styles("border-left-style"),
            $styles("border-left-width"),
            $tableEdges?leftEdge,
            $hasTableBorder
        ),
        "borderRight": app:evaluateBorderStyle(
            $styles("border-right-style"),
            $styles("border-right-width"),
            $tableEdges?rightEdge,
            $hasTableBorder
        ),
        "backgroundColor": if( tokenize($styles("background-color"), ',\s*') => string-join(',') = ("#000000", 'rgb(128,128,128)') )
            then if( $styles("background-color") = "#000000")
                then "rgba(0, 0, 0, 0.3)" (:~ color compatible with Fonto ~:)
                else "rgba(128, 128, 128, 0.4)" (:~ color compatible with Fonto ~:)
            else
                $styles("background-color")
    }
};