use utf8; use strict; use JSON::PP; use open qw(:std :utf8);
# Keeps a daily record of the sea for the "last 30 days" statistics in the test version.
# After each successful update it copies today's forecast row (8 points, flag, IMS hourly heights) of every city
# from index.html into history.json, replacing today's entry, and keeps the last 45 days.
# It only reads index.html, never changes it. update.sh runs it so that a failure here never stops the forecast update.
my($app,$out)=@ARGV;
my $h=do{open my$f,'<:utf8',$app or die "$app $!";local$/;<$f>};
my $j=JSON::PP->new->canonical;
my $hist=-s $out?do{open my$f,'<:utf8',$out or die;local$/;$j->decode(<$f>)}:{};
my @lt=localtime;my $iso=sprintf'%04d-%02d-%02d',$lt[5]+1900,$lt[4]+1,$lt[3];my $dm=sprintf'%02d/%02d',$lt[3],$lt[4]+1;
my %day;
while($h=~/^'([^']+)':\{now:\{[^}]*\},gs:'[^']*',ims:\{(.*?)\},days:\[\n\['\Q$dm\E','([^']*)',\[(\[.*?\])\]\]/mg){
 my($city,$ims,$flag,$rows)=($1,$2,$3,$4);
 my @r=map{my@c=split/,/,$_;s/'//g for@c;[map{/^-?[\d.]+$/?$_+0:$_}@c]}$rows=~/\[([^\[\]]+)\]/g;
 next unless @r==8;
 my %e=(f=>$flag,d=>\@r);
 if($ims=~/'\Q$dm\E':\[(.*?)\]/){my@v=map{$_ eq 'null'?undef:$_+0}split/,/,$1;$e{i}=\@v if @v==24}
 $day{$city}=\%e}
die "no city starts today ($dm)\n" unless %day;
$hist->{$iso}=\%day;
my @keep=(sort keys %$hist)[-45..-1];@keep=grep{defined}@keep;
my %new;$new{$_}=$hist->{$_} for @keep;
open my$o,'>:utf8',"$out.tmp" or die;print$o $j->encode(\%new),"\n";close$o;rename "$out.tmp",$out or die;
print "history: $iso, ".join(', ',sort keys %day)."\n";
